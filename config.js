// Configurazione centrale Shelly - ComfyHost
window.COMFYHOST_SHELLY = {
  SERVER_URI: "https://shelly-234-eu.shelly.cloud",
  AUTH_KEY: "INCOLLA_QUI_LA_TUA_AUTH_KEY"
};

window.openComfyHostDoor = async function (deviceId) {
  const { SERVER_URI, AUTH_KEY } = window.COMFYHOST_SHELLY;

  const response = await fetch(
    `${SERVER_URI}/v2/devices/api/set/switch?auth_key=${encodeURIComponent(AUTH_KEY)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: deviceId,
        channel: 0,
        on: true,
        toggle_after: 1
      })
    }
  );

  const testo = await response.text();

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${testo}`);
  }

  return testo;
};
