'use server';

export async function submitContact(prevState: any, formData: FormData) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const name = formData.get('name');
  const email = formData.get('email');
  const subject = formData.get('subject');
  const message = formData.get('message');

  // Simple validation
  if (!name || !email || !message) {
    return {
      success: false,
      message: 'Lütfen tüm zorunlu alanları doldurunuz.',
    };
  }

  // Log to console (Simulate sending email)
  console.log('--- New Contact Form Submission ---');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Subject:', subject);
  console.log('Message:', message);
  console.log('-----------------------------------');

  return {
    success: true,
    message: 'Mesajınız başarıyla gönderildi. En kısa sürede dönüş yapılacaktır.',
  };
}
