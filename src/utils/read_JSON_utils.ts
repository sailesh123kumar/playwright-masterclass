import fs from 'fs'


export function getJSONData(filePath: string): any {
    try {
        const data = fs.readFileSync(filePath, 'utf-8');
        const jsonData = JSON.parse(data);
        return jsonData;
    }   catch (error) { 
        console.error('Error reading JSON file:', error);
        throw error;
    }   
}