// Configurazione centrale Shelly - ComfyHost
window.COMFYHOST_SHELLY = {
  SERVER_URI: "https://shelly-234-eu.shelly.cloud",
  AUTH_KEY: "M2MyYzlkdWlk31BD5EF51539AF8EE7F0F0EB878D2D73D8A9BA8A81C1AF74156E41C40D90B39D82BC0DAAA55283D3"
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
