import React, { useEffect, useMemo, useState } from 'react';
import { formatRelative, toDate } from '../../utils/date';

type LastFetchedProps = {
    fetchedAt?: string | number | Date;
    className?: string;
};

const LastFetched: React.FC<LastFetchedProps> = ({ fetchedAt, className }) => {
    const [now, setNow] = useState(Date.now());
    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 20000);
        return () => clearInterval(id);
    }, []);

    const date = toDate(fetchedAt);
    if (!date) return <span className={className}>Last fetched —</span>;

    const exact = date.toLocaleString();
    const relative = useMemo(() => formatRelative(date), [date, now]);
    const isStale = useMemo(() => Date.now() - date.getTime() > 5 * 60 * 1000, [date, now]);

    return (
        <span
            className={className}
            title={exact}
            aria-live="polite"
            style={{ color: isStale ? '#ef4444' : undefined }}
        >
            Last fetched {relative}
        </span>
    );
};

export default LastFetched;
