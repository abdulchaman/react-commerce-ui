interface ErrorProps {
    message: string;
}

export const Error = ({ message }: ErrorProps) => {
    return (
        <div className="m-auto w-1/3 bg-red-300 p-4">
            <h4>{message}</h4>
        </div>
    );
};
