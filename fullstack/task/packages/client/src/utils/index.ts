export const minutesPassed = (lastCachedAt: Date) => {
    const currentTime = new Date();
    const diffInMilliseconds = Math.abs(currentTime.getTime() - lastCachedAt.getTime());

    const secondsPassed = Math.round(diffInMilliseconds / 1000);

    if (secondsPassed < 60) {
        if (secondsPassed < 10) {
            return `just now`;
        }
        return `${secondsPassed} seconds ago`;
    }

    const minutesPassed = Math.round(secondsPassed / 60);

    if (minutesPassed === 1) {
        return `1 minute ago`;
    }

    return `${minutesPassed} minutes ago`;
};
