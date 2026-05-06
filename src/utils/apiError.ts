interface APiErrors {
  badRequest: (message: string) => Response;
  notFound: (message: string) => Response;
  unAuthorized: (message: string) => Response;
  forbidden: (message: string) => Response;
  limit: (message: string) => Response;
}

interface Response {
  message: string;
  status: number;
}

export const apiErrors: APiErrors = {
  badRequest: (message) => ({
    message,
    status: 400,
  }),
  forbidden: (message) => ({
    message,
    status: 403,
  }),
  limit: (message) => ({
    message,
    status: 429,
  }),
  unAuthorized: (message) => ({
    message,
    status: 401,
  }),
  notFound: (message) => ({
    message,
    status: 404,
  }),
};
