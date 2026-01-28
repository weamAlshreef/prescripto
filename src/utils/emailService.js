    import emailjs from '@emailjs/browser';

    // Initialize EmailJS with your public key
    // Get these from https://www.emailjs.com/
    const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // هتحطي الـ Service ID من EmailJS
    const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // هتحطي الـ Template ID من EmailJS
    const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // هتحطي الـ Public Key من EmailJS

    // Initialize EmailJS
    emailjs.init(EMAILJS_PUBLIC_KEY);

    export const sendAppointmentConfirmation = (appointmentData) => {
    const templateParams = {
        to_email: appointmentData.userEmail,
        to_name: appointmentData.userName,
        doctor_name: appointmentData.docName,
        appointment_date: appointmentData.date,
        appointment_time: appointmentData.time,
        doctor_speciality: appointmentData.speciality,
        appointment_fee: appointmentData.fees,
        address_line1: appointmentData.address.line1,
        address_line2: appointmentData.address.line2
    };

    return emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
    )
    .then((response) => {
        console.log('Email sent successfully!', response.status, response.text);
        return { success: true, response };
    })
    .catch((error) => {
        console.error('Email failed to send:', error);
        return { success: false, error };
    });
    };

    // دالة إضافية لإرسال إيميل إلغاء الموعد
    export const sendAppointmentCancellation = (appointmentData) => {
    const templateParams = {
        to_email: appointmentData.userEmail,
        to_name: appointmentData.userName,
        doctor_name: appointmentData.docName,
        appointment_date: appointmentData.date,
        appointment_time: appointmentData.time
    };

    return emailjs.send(
        EMAILJS_SERVICE_ID,
        'YOUR_CANCELLATION_TEMPLATE_ID', // لو عايزة template مختلف للإلغاء
        templateParams
    )
    .then((response) => {
        console.log('Cancellation email sent!', response);
        return { success: true, response };
    })
    .catch((error) => {
        console.error('Cancellation email failed:', error);
        return { success: false, error };
    });
    };

    // دالة لإرسال تذكير بالموعد
    export const sendAppointmentReminder = (appointmentData) => {
    const templateParams = {
        to_email: appointmentData.userEmail,
        to_name: appointmentData.userName,
        doctor_name: appointmentData.docName,
        appointment_date: appointmentData.date,
        appointment_time: appointmentData.time,
        reminder_message: 'This is a reminder for your upcoming appointment.'
    };

    return emailjs.send(
        EMAILJS_SERVICE_ID,
        'YOUR_REMINDER_TEMPLATE_ID',
        templateParams
    )
    .then((response) => {
        console.log('Reminder email sent!', response);
        return { success: true, response };
    })
    .catch((error) => {
        console.error('Reminder email failed:', error);
        return { success: false, error };
    });
    };