export const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export async function generateRandomNameAsync(length: number): Promise<string> {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const fragments = [
    "tor",
    "vil",
    "ran",
    "thar",
    "zin",
    "mak",
    "nar",
    "li",
    "din",
    "gul",
  ];

  let randomName = "";

  // Simulate async operations using `Promise`
  for (let i = 0; i < length / 2; i++) {
    randomName += await new Promise<string>((resolve) => {
      setTimeout(
        () => resolve(fragments[Math.floor(Math.random() * fragments.length)]),
        10
      );
    });
  }

  // Simulate async for random characters
  for (let i = 0; i < length / 2; i++) {
    randomName += await new Promise<string>((resolve) => {
      setTimeout(
        () =>
          resolve(
            characters.charAt(Math.floor(Math.random() * characters.length))
          ),
        10
      );
    });
  }

  return randomName;
}

export const formatTime = (timeInSeconds: number): string => {
  if (timeInSeconds < 60) {
    // Display seconds if less than 1 minute
    return `${timeInSeconds.toFixed(0)}s`;
  } else if (timeInSeconds < 3600) {
    // Display minutes and seconds if less than 1 hour
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}m ${seconds}s`;
  } else {
    // Display hours and minutes if greater than 1 hour
    const hours = (timeInSeconds / 3600).toFixed(1);
    return `${hours}h`;
  }
};