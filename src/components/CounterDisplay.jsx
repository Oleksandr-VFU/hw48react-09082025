import { useSelector } from 'react-redux';

const CounterDisplay = () => {
    const value = useSelector(state => state.counter.value)

    return (
        <div className="text-xl text-white bg-gray-700 p-4 rounded-lg shadow-md text-center">
            Поточне значення лічильника: <span className="text-cyan-400 font-bold">{value}</span>
        </div>
    );
}

export default CounterDisplay;