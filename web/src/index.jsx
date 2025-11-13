import React, { useState, useEffect, useCallback } from 'react';
import useStore from './state/store';
import SendNuiCallback from './utils/sendnuicallback';


export default function Homepage() {
    const { value, buttonValue, setButtonValue, resetState } = useStore();
    const [whoami, setWhoami] = useState('?')

    useEffect(() => {
        SendNuiCallback('whoami', {}, (cb) => {
            setWhoami(cb)
        })
    }, [])

    const handleChangeValue = useCallback(() => {
        setButtonValue('Button Value')
    }, [setButtonValue])

    const handleReset = useCallback(() => {
        resetState()
    }, [resetState])

    return (
        <div className='nui-wrapper w-screen h-screen flex justify-center items-center'>
            <div id="nui-content" className='w-1/2 h-1/2 bg-red-400'>
                <p><strong>Value:</strong> {value}</p>
                <p><strong>ButtonValue:</strong> {buttonValue}</p>
                <p><strong>Who am i: </strong> {whoami}</p>
                <button type="button" className='bg-slate-500 p-2 border-2 mt-2 text-white font-semibold rounded-lg' onClick={handleChangeValue}>Change Value</button>
                <button type="button" className='bg-slate-500 p-2 border-2 ml-3 text-white font-semibold rounded-lg' onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}