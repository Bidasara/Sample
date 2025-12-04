import fs from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'db.json');

export async function getDbData() {
  try {
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    console.error('Error reading DB file:', error);
    return null;
  }
}

export async function getHeroData() {
    const data = await getDbData();
    return data?.hero;
}

export async function getServicesData() {
    const data = await getDbData();
    return data?.services;
}

export async function getComparisonData() {
    const data = await getDbData();
    return data?.comparison;
}

export async function getFeaturesData() {
    const data = await getDbData();
    return data?.features;
}

export async function getNavigationData() {
    const data = await getDbData();
    return data?.navigation;
}
