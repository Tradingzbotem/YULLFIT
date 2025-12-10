import modulesEN from '../data/modules_EN.json';
import modulesPL from '../data/modules_PL.json';
import modulesRU from '../data/modules_RU.json';
import fs from 'fs';
import path from 'path';

export interface ModuleMeta {
  id: string;
  title: string;
  language: string;
  slug: string;
  quizId: string;
  order: number;
}

export function getModules(language: string = 'EN'): ModuleMeta[] {
  switch (language.toUpperCase()) {
    case 'PL':
      return modulesPL as ModuleMeta[];
    case 'RU':
      return modulesRU as ModuleMeta[];
    default:
      return modulesEN as ModuleMeta[];
  }
}

export function getModuleById(id: string, language: string = 'EN'): ModuleMeta | undefined {
  const list = getModules(language);
  return list.find((m) => m.id === id);
}

export function getQuizByModuleId(moduleId: string, language: string = 'EN') {
  const fileName = `quiz_${moduleId}_${language.toUpperCase()}.json`;
  const filePath = path.join(process.cwd(), 'public', 'materiały', moduleId, fileName);
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}


