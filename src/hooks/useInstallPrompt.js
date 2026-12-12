import { useCallback, useEffect, useState } from 'react'


export function useInstallPrompt() {
  const [promptEvent, setPromptEvent] = useState(null)

  useEffect(() => {
    function handleBeforeInstall(event) {
      event.preventDefault()   
      setPromptEvent(event)    
    }
    function handleInstalled() {
      setPromptEvent(null)     
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const install = useCallback(async () => {
    if (!promptEvent) return
    promptEvent.prompt()          
    await promptEvent.userChoice  
    setPromptEvent(null)          
  }, [promptEvent])

  return { canInstall: promptEvent !== null, install }
}