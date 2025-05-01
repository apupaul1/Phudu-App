export const getAppointments = () =>{
    const appointments = localStorage.getItem('appointments')
    if(appointments) return JSON.parse(appointments)
    return []
}

export const bookAppointment = doctor =>{
    const appointments = getAppointments()
    const isExist = appointments.find(p=>p.id===doctor.id)
    if(isExist) return console.log("Already Booked");
    appointments.push(doctor)
    localStorage.setItem('appointments', JSON.stringify(appointments))
}

export const cancelAppointment = id => {
    const appointments = getAppointments()
    const remainingAppointments = appointments.filter(doctor => doctor.id!==id)
    localStorage.setItem('appointments', JSON.stringify(remainingAppointments))
}