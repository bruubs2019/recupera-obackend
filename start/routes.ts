import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

router.post('register', '#controllers/auth_controller.register')
router.post('login', '#controllers/auth_controller.login')

router.get('tasks', '#controllers/tasks_controller.index').use(middleware.auth())
router.post('tasks', '#controllers/tasks_controller.store').use(middleware.auth())
router.put('tasks/:id', '#controllers/tasks_controller.update').use(middleware.auth())
router.delete('tasks/:id', '#controllers/tasks_controller.destroy').use(middleware.auth())
