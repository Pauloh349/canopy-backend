import { nanoid } from "nanoid";

export function generateUserId(): string {
  return `${nanoid(12)}`;
}

export function generateDocId(): string {
  return `${nanoid(15)}`;
}

console.log(generateUserId());
console.log(generateDocId());
