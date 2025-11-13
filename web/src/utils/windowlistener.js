import { useEffect } from "react"
import useStore from "../state/store"


const WindowListener = ({children}) => {
    const { setState } = useStore()

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setState({ type: 'hideUI' })
            }
        }
        
        document.addEventListener('keydown', handleKeyDown)
        
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [setState]);

    useEffect(() => {
        const handleMessage = (event) => {
            const { value } = event.data.data;
            const type = event.data.type
            setState({ type: type, data: event.data.data })
        }
        
        window.addEventListener('message', handleMessage)
        
        return () => {
            window.removeEventListener('message', handleMessage)
        }
    }, [setState])
    
    return children;
}


export default WindowListener;