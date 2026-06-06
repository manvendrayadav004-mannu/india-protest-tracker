import fs from 'fs'
import path from 'path'

export function getAllMovements() {
  const filePath = path.join(process.cwd(), 'data', 'movements.json')
  const raw = fs.readFileSync(filePath, 'utf-8')
  return JSON.parse(raw)
}

export function getMovementById(id) {
  const movements = getAllMovements()
  return movements.find((m) => m.id === parseInt(id)) || null
}
