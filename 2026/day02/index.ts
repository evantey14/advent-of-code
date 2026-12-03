import { join } from 'path'

const WAYPOINTS = 'roygbv'

const args = Bun.argv.slice(2)
const input = args[0] ?? 'example'

const file = await Bun.file(join(import.meta.dir, `${input}.txt`)).text()
const program = file.trim().split('')
const numbers = program
  .map((c) => WAYPOINTS.indexOf(c))
  .map((i) => (i === 0 ? 6 : i))

function runProgram(numbers: number[]) {
  let sum = numbers[0]!

  for (let i = 1; i < numbers.length; i++) {
    const previous = numbers[i - 1]!
    const current = numbers[i]!
    sum += current > previous ? current - previous : 6 - previous + current
  }
  return sum
}

// Part 1

console.log(numbers)
console.log(runProgram(numbers))

// Part 2

const rearrangedNumbers = numbers.sort().reverse()

console.log(rearrangedNumbers)
console.log(runProgram(rearrangedNumbers))
