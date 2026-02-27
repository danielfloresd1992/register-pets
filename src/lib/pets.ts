import { promises as fs } from 'fs';
import path from 'path';

const FILE = path.join(process.cwd(), 'data', 'pets.json');

async function ensureFile() {
  try {
    await fs.access(FILE);
  } catch (err) {
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, '[]');
  }
}

export async function getPets(): Promise<Array<{ id: number; name: string }>> {
  await ensureFile();
  const txt = await fs.readFile(FILE, 'utf8');
  return JSON.parse(txt || '[]');
}

export async function addPet(name: string) {
  const pets = await getPets();
  const id = pets.length ? Math.max(...pets.map((p) => p.id)) + 1 : 1;
  const pet = { id, name };
  pets.push(pet);
  await fs.writeFile(FILE, JSON.stringify(pets, null, 2));
  return pet;
}

export async function getPetById(id: number) {
  const pets = await getPets();
  return pets.find((p) => p.id === id) || null;
}

export async function updatePet(id: number, data: { name?: string }) {
  const pets = await getPets();
  const i = pets.findIndex((p) => p.id === id);
  if (i === -1) return null;
  pets[i] = { ...pets[i], ...data };
  await fs.writeFile(FILE, JSON.stringify(pets, null, 2));
  return pets[i];
}

export async function deletePet(id: number) {
  const pets = await getPets();
  const i = pets.findIndex((p) => p.id === id);
  if (i === -1) return false;
  pets.splice(i, 1);
  await fs.writeFile(FILE, JSON.stringify(pets, null, 2));
  return true;
}
