import asyncio
import websockets
import json
import random

async def send_angles(websocket):
    try:
        while True:
            angles = [random.randint(0, 180) for _ in range(3)]
            grip = "open" if random.random() > 0.5 else "closed"
            msg = json.dumps({"angles": angles, "grip": grip})
            await websocket.send(msg)
            print("Sent:", msg)
            await asyncio.sleep(1)
    except websockets.ConnectionClosed:
        print("Client disconnected")

# Latest websockets (10+) only passes websocket
async def handler(websocket):
    print("Client connected")
    await send_angles(websocket)

async def main():
    server = await websockets.serve(handler, "localhost", 8765)
    print("WebSocket server running at ws://localhost:8765")
    await server.wait_closed()

if __name__ == "__main__":
    asyncio.run(main())
