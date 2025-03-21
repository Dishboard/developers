
interface Props {
  lastUpdateDate?: Date
}

const LastUpdateBadge = ({ lastUpdateDate}: Props) => {
    const formatDate = () => {
      try {
        const date = lastUpdateDate ? new Date(lastUpdateDate) : new Date();
        
        const formattedDate = date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
        
        const formattedTime = date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        });
        
        return `${formattedDate} at ${formattedTime}`;
      } catch (error) {
        return 'Unknown date';
      }
    };

    return (
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div className="flex flex-col">
            <span className="text-xs text-gray-600">Last Updated</span>
            <span className="text-sm font-medium text-gray-900">
              {formatDate()}
            </span>
          </div>
        </div>
    );
}

export { LastUpdateBadge };

