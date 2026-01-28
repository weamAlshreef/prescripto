import { doctors } from "../assets/assets";
import { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
    
    const currencySymbol = '$';
    const [appointments, setAppointments] = useState([]);
    const [token, setToken] = useState(localStorage.getItem('token') || false);

    // BOOK APPOINTMENT
    const bookAppointment = (appointmentData) => {
        setAppointments(prev => [...prev, appointmentData]);
    }

    // Cancel Appointment
    const cancelAppointment = (appointmentId) => {
        setAppointments(prev => prev.filter(apt => apt.id !== appointmentId));
    }

    const value = {
        doctors,
        currencySymbol,
        appointments,
        bookAppointment,
        cancelAppointment,
        token,
        setToken
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider;