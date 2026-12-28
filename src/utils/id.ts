import { nanoid } from "nanoid";

export function generateUserId(): string {
  return `${nanoid(11)}`;
}

export function generateDocId(): string {
  return `${nanoid(6)}`;
}

console.log(generateUserId());
console.log(generateDocId());
