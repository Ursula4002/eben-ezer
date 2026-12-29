/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router.get('/', [controllers.Testimonies, 'home']).as('home')
router.get('/temoigner/:day', [controllers.Testimonies, 'create']).as('testimonies.create')
router.post('/temoignages', [controllers.Testimonies, 'store']).as('testimonies.store')
router.get('/retrospective', [controllers.Testimonies, 'retrospective']).as('retrospective')
