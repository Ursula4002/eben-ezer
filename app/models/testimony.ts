import { BaseModel, column } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'

export default class Testimony extends BaseModel {
  static table = 'testimonies'

  @column({ isPrimary: true }) declare id: number
  @column() declare authorName: string
  @column() declare content: string
  @column() declare calendarDay: number
  @column.dateTime({ autoCreate: true }) declare createdAt: DateTime
  @column.dateTime({ autoCreate: true, autoUpdate: true }) declare updatedAt: DateTime
}
