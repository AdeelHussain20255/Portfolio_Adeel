'use server'

export interface ActionResponse {
  success: boolean;
  message?: string;
  error?: string;
}

export async function submitContactForm(prevState: unknown, formData: FormData): Promise<ActionResponse> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const message = formData.get('message') as string

  if (!name || !email || !message) {
    return { success: false, error: 'All fields are required.' }
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY

  if (!accessKey) {
    return { success: false, error: 'Server configuration error.' }
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: name,
        email: email,
        message: message,
        subject: `New Portfolio Message from ${name}`,
      }),
    })

    const result = await response.json()

    if (result.success) {
      return { success: true, message: 'Message sent successfully!' }
    } else {
      return { success: false, error: result.message || 'Failed to send message.' }
    }
  } catch (error) {
    console.error('Web3Forms Error:', error)
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { success: false, error: `Error: ${errorMessage}` }
  }
}
