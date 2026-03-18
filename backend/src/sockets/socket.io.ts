import { Server, Socket } from 'socket.io'
import { Server as HttpServer } from 'http'

class SocketManager {
    private static instance: SocketManager
    private io: Server | null = null

    private constructor() { }

    // Obtener la instancia única
    static getInstance(): SocketManager {
        if (!SocketManager.instance) {
            SocketManager.instance = new SocketManager()
        }
        return SocketManager.instance
    }

    // Inicializar con el servidor HTTP — llamar solo en server.ts
    init(httpServer: HttpServer): Server {
        this.io = new Server(httpServer, {
            cors: { origin: process.env.SOCKET_IO_ORIGIN || '*' }
        })

        this.io.on('connection', (socket: Socket) => {
            console.log('socket connected', socket.id)
            this.registerEvents(socket)
        })
        console.log('Socket initialized')
        return this.io
    }

    // Eventos globales que aplican a cualquier conexión
    private registerEvents(socket: Socket): void {
        socket.on('disconnect', () => {
            console.log('socket disconnected', socket.id)
        })
    }

    // Getter para emitir desde cualquier parte
    getIO(): Server {
        if (!this.io) throw new Error('Socket.IO not initialized. Call init() first.')
        return this.io
    }

    // Métodos de utilidad para emitir eventos
    emit(event: string, data: unknown): void {
        this.getIO().emit(event, data)
    }

    emitToRoom(room: string, event: string, data: unknown): void {
        this.getIO().to(room).emit(event, data)
    }

    emitToSocket(socketId: string, event: string, data: unknown): void {
        this.getIO().to(socketId).emit(event, data)
    }
}


export const socketManager = SocketManager.getInstance()