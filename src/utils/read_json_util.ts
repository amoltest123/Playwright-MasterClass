import fs from 'fs';

export function getJSONData(pathOfJSONFile: string) {
    const data = fs.readFileSync(pathOfJSONFile, 'utf-8')
    const jsonData = JSON.parse(data)
    return jsonData
}