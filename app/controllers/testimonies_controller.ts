import Testimony from '#models/testimony'
import { testimonyValidator } from '#validators/testimony'
import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import { DateTime } from 'luxon'

export default class TestimoniesController {
  async home({ view, session }: HttpContext) {
    const testimonies = await Testimony.query().orderBy('calendar_day', 'asc')
    const occupied = Object.fromEntries(testimonies.map((item) => [item.calendarDay, item.authorName]))
    const calendarRows = [
      Array.from({ length: 8 }, (_, index) => index + 1),
      Array.from({ length: 8 }, (_, index) => index + 9),
      Array.from({ length: 8 }, (_, index) => index + 17),
      Array.from({ length: 7 }, (_, index) => index + 25),
    ]
    const notice = session.flashMessages.get('notice')
    return view.render('pages/home', { occupied, notice, calendarRows })
  }

  async create({ params, response, session, view }: HttpContext) {
    const day = Number(params.day)
    if (!Number.isInteger(day) || day < 1 || day > 31) return response.notFound()
    const occupied = await Testimony.findBy('calendarDay', day)
    if (occupied) {
      response.redirect().toRoute('home')
      return
    }
    const notice = session.flashMessages.get('notice')
    return view.render('pages/testimony_form', { day, notice })
  }

  async store({ request, response, session }: HttpContext) {
    const payload = await request.validateUsing(testimonyValidator)
    const authorName = payload.anonymous ? 'Anonyme' : payload.authorName
    if (!authorName) {
      session.flash('notice', 'Indiquez votre prénom ou pseudonyme, ou choisissez la publication anonyme.')
      return response.redirect().toRoute('testimonies.create', { day: payload.calendarDay })
    }
    try {
      await Testimony.create({
        authorName,
        content: payload.content,
        calendarDay: payload.calendarDay,
      })
    } catch (error) {
      if ((error as { code?: string }).code === '23505' || (error as { code?: string }).code === 'SQLITE_CONSTRAINT_UNIQUE') {
        session.flash('notice', 'Cette date vient d’être réservée. Choisissez une autre case disponible.')
        return response.redirect().toRoute('home')
      }
      throw error
    }
    session.flash('notice', 'Votre témoignage a été publié. Merci de l’avoir partagé.')
    return response.redirect().toRoute('home')
  }

  async retrospective({ view, response }: HttpContext) {
    const isProduction = app.inProduction
    if (isProduction) {
      const today = DateTime.now().setZone('Europe/Paris')
      const openingDay = DateTime.fromISO('2027-01-01', { zone: 'Europe/Paris' })
      if (today.toMillis() < openingDay.toMillis()) return view.render('pages/retrospective_waiting')
      if (today.month !== 1 || today.day !== 1) return response.notFound()
    }
    const testimonies = await Testimony.query().orderBy('calendar_day', 'asc')
    const entries = testimonies.map((testimony, index) => ({ testimony, position: index + 1, zeroIndex: index }))
    return view.render('pages/retrospective', { entries, testimonyCount: testimonies.length })
  }
}
