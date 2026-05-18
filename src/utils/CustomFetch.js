/** Safe for Metro log forwarding (avoid logging raw Response objects). */
export function summarizeFetchResponse(response) {
  if (response == null || typeof response !== 'object') {
    return response;
  }
  if (typeof response.status !== 'number') {
    return response;
  }
  try {
    return {
      url: response.url,
      ok: response.ok,
      status: response.status,
      redirected: response.redirected,
      type: response.type,
    };
  } catch {
    return { note: '[Response: could not summarize]' };
  }
}

export async function customFetch(url, options = {}, withLogging = false) {
  if (withLogging) {
    console.log(
      '\ncustomFetch ----------------------------------------------------------------------\n'
    );
    console.log('[customFetch] Request:', url, options);
    console.log('\n');
  }

  try {
    const response = await fetch(url, options);

    if (withLogging) {
      console.log('[customFetch] Status:', response.status);
      console.log('[customFetch] Response:', summarizeFetchResponse(response));
      console.log('\n');
    }

    const cloned = response.clone();

    let json = null;

    try {
      json = await cloned.json();

      if (withLogging) {
        console.log('[customFetch] JSON:', json);
        console.log('\n');
      }
    } catch (_) {
      if (withLogging) {
        console.log('[customFetch] Not a JSON response');
        console.log('\n');
      }
    }

    return response;
  } catch (error) {
    if (withLogging) {
      console.error('[customFetch] Error:', error);
      console.error('\n');
    }

    throw error;
  }
}
