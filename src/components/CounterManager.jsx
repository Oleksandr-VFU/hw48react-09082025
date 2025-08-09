import { useDispatch, useSelector } from 'react-redux';
import CounterDisplay from './CounterDisplay';
import { increment, decrement, reset, fetchInitialValue } from '../redux/counterSlice';

const CounterManager = () => {
    const dispatch = useDispatch()
    const status = useSelector(state => state.counter.status)
    const error = useSelector(state => state.counter.error)

    return (
        <>
            {status === 'loading' && <p style={{ color: 'green', fontWeight: 'bold'}}>Завантаження даних… ⏳</p>}
            {status === 'failed' && <p style={{ color: 'red' }}>Помилка: {error}</p>}
            {status === 'succeeded' && <CounterDisplay />}
            <div className="managment-panel">
                <button onClick={() => dispatch(fetchInitialValue())}>Отримати дані з АРІ</button>
                <button onClick={() => dispatch(increment())}>Збільшити</button>
                <button onClick={() => dispatch(decrement())}>Зменшити</button>
                <button onClick={() => dispatch(reset())}>Скинути</button>
            </div> 
        </>
    );
}

export default CounterManager;