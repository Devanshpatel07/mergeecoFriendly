export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'a5eeae47-997c-4b2f-a3d1-622a20ba6aa';

export interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

/** Submits FormData to Web3Forms with the configured access key. */
export async function submitWeb3Form(formData: FormData): Promise<Web3FormsResponse> {
  if (!formData.has('access_key')) {
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    body: formData,
  });

  const data = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
  } | null;

  return {
    success: Boolean(response.ok && data?.success),
    message: typeof data?.message === 'string' ? data.message : undefined,
  };
}
