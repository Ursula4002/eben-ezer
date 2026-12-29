import vine from '@vinejs/vine'

export const testimonyValidator = vine.create({
  authorName: vine.string().trim().maxLength(80).optional(),
  content: vine.string().trim().minLength(1).maxLength(15000),
  calendarDay: vine.number().range([1, 31]),
  consent: vine.accepted(),
  anonymous: vine.accepted().optional(),
})
