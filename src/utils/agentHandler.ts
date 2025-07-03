import * as fs from 'fs'
import * as path from 'path'
import { AgentResponse } from '../types/agent'

const RESPONSE_DIR = '.flame-agent-responses'

export async function waitForAgentResponse(taskId: string): Promise<AgentResponse> {
  const responsePath = path.join(RESPONSE_DIR, `${taskId}.json`)
  
  // Poll for response file
  while (true) {
    if (fs.existsSync(responsePath)) {
      const response = JSON.parse(fs.readFileSync(responsePath, 'utf8'))
      fs.unlinkSync(responsePath) // Clean up
      return response
    }
    await new Promise(resolve => setTimeout(resolve, 1000)) // Poll every second
  }
}

export async function processAgentResponse(
  response: AgentResponse, 
  fileData: any, 
  currentContents: string
): Promise<void> {
  switch (response.action) {
    case 'patch':
      if (response.patchData) {
        let contents = currentContents
        for (const patch of response.patchData) {
          contents = contents.replace(patch.search, patch.replace)
        }
        await fs.promises.writeFile(fileData.path, contents)
        fileData.change = 'modified'
      }
      break
      
    case 'create':
      if (response.createData) {
        await fs.promises.writeFile(fileData.path, response.createData.contents)
        fileData.change = 'created'
      }
      break
      
    case 'delete':
      await fs.promises.unlink(fileData.path)
      fileData.change = 'deleted'
      break
      
    case 'skip':
      fileData.change = 'skipped'
      fileData.error = response.reason || 'Skipped by agent'
      break
  }
}