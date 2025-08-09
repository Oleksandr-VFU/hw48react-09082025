import { useDispatch, useSelector } from 'react-redux';
import CounterDisplay from './CounterDisplay';
import { increment, decrement, reset, fetchInitialValue } from '../redux/counterSlice';

const CounterManager = () => {
    const dispatch = useDispatch()
    const status = useSelector(state => state.counter.status)
    const error = useSelector(state => state.counter.error)

    return (
        <div className="w-full max-w-md bg-gray-800 rounded-xl shadow-xl p-6 space-y-6">
            {status === 'loading' && <p className="text-green-400 font-semibold animate-pulse">Завантаження даних… ⏳</p>}
            {status === 'failed' && <p className="text-red-500 font-medium">Помилка: {error}</p>}
            {status === 'succeeded' && <CounterDisplay />}
            <div className="grid grid-cols-2 gap-4 mt-4">
                <button
                    onClick={() => dispatch(fetchInitialValue())}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                >Отримати дані з АРІ</button>
                <button
                    onClick={() => dispatch(increment())}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                >Збільшити</button>
                <button
                    onClick={() => dispatch(decrement())}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                >Зменшити</button>
                <button
                    onClick={() => dispatch(reset())}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                >Скинути</button>
            </div> 
        </div>
    );
}

export default CounterManager;