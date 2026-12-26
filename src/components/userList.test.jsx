import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { UserList } from './userList'

const jsonResponse = (body, init) => new Response(JSON.stringify(body), init)

beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
})

afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
})

test('muestra los usuarios recibidos', async () => {
    fetch.mockResolvedValue(jsonResponse([{ id: 1, name: 'Leanne Graham' }]))

    render(<UserList endpoint="users" />)

    expect(screen.getByRole('status').textContent).toBe('Cargando')
    expect(await screen.findByText('Leanne Graham')).toBeTruthy()
})

test('muestra un error si no hay red en lugar de quedarse cargando', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'))

    render(<UserList endpoint="users" />)

    expect((await screen.findByRole('alert')).textContent).toContain('Failed to fetch')
    expect(screen.queryByRole('status')).toBeNull()
})

test('trata una respuesta HTTP de error como error', async () => {
    fetch.mockResolvedValue(jsonResponse({}, { status: 404 }))

    render(<UserList endpoint="users" />)

    expect((await screen.findByRole('alert')).textContent).toContain('404')
})

test('al cambiar de endpoint cancela la petición anterior e ignora su respuesta', async () => {
    const pending = {}
    fetch.mockImplementation((url, { signal }) => new Promise((resolve) => {
        pending[url.split('/').pop()] = { resolve, signal }
    }))

    const { rerender } = render(<UserList endpoint="users" />)
    rerender(<UserList endpoint="comments" />)

    expect(pending.users.signal.aborted).toBe(true)
    pending.comments.resolve(jsonResponse([{ id: 1, body: 'Un comentario' }]))
    expect(await screen.findByText('Un comentario')).toBeTruthy()

    pending.users.resolve(jsonResponse([{ id: 1, name: 'Usuario antiguo' }]))
    await new Promise((resolve) => setTimeout(resolve))

    expect(screen.queryByText('Usuario antiguo')).toBeNull()
    expect(screen.getByText('Un comentario')).toBeTruthy()
})
