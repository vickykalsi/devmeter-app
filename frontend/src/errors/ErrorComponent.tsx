import { useRouteError } from "react-router-dom";

function ErrorComponent() {
  const error = useRouteError()
  if (error instanceof Error)
    return <h1>{error.message}</h1>
  if (typeof error === "string")
    return <h1>{error}</h1>
  return <h1>something went wrong</h1>
}

export default ErrorComponent