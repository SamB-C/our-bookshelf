import { changeTitle } from '@/app/test'
import { resetDatabase } from '@/src/lib/setupTestData'
import { promises as fs } from 'fs'
import { describe } from 'node:test'

describe('test', () => {
    it('changeTitle', async () => {
        await resetDatabase();
        const oldBook = await fs.readFile('./testDataJSON/Books.json', 'utf-8')
        const newBook = {
            ...JSON.parse(oldBook)[11],
            title: 'test'
        }
        changeTitle('test')
            .then(changedBook => {
                expect(changedBook).toBe(newBook)
            })
            .catch(err => {
                console.error(err)
            });
    })
})