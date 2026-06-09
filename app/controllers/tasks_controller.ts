import Tarefa from '#models/tarefa'
import type { HttpContext } from '@adonisjs/core/http'

export default class TasksController {
  async index({ auth }: HttpContext) {
    const user = auth.user!
    const tasks = await Tarefa.query().where('user_id', user.id)
    return tasks
  }

  async store({ request, response, auth }: HttpContext) {
    try {
      const user = auth.user!

      const titulo = request.input('titulo')

      if (!titulo) {
        return response.status(400).json({ error: 'O título é obrigatório' })
      }
      const task = await Tarefa.create({
        titulo,
        concluida: false,
        userId: user.id,
      })

      return response.status(201).json(task)
    } catch (error) {
      return response.status(500).json({ error: 'Erro ao criar tarefa' })
    }
  }

  async update({ params, request, response, auth }: HttpContext) {
    try {
      const user = auth.user!
      const task = await Tarefa.query()
        .where('id', params.id)
        .where('user_id', user.id)
        .firstOrFail()

      const { titulo, concluida } = request.only(['titulo', 'concluida'])

      if (titulo !== undefined && !titulo) {
        return response.status(400).json({ error: 'O título não pode estar vazio' })
      }
      task.merge({ titulo, concluida })
      await task.save()

      return task
    } catch (error) {
      return response.status(404).json({ error: 'Tarefa não encontrada' })
    }
  }

  async destroy({ params, response, auth }: HttpContext) {
    try {
      const user = auth.user!

      const task = await Tarefa.query()
        .where('id', params.id)
        .where('user_id', user.id)
        .firstOrFail()

      await task.delete()

      return response.status(204)
    } catch (error) {
      return response.status(404).json({ error: 'Tarefa não encontrada' })
    }
  }
}
