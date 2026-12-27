import { createAuthClient } from 'better-auth/react';
import { jwtClient, inferAdditionalFields } from 'better-auth/client/plugins';

export const authClient = createAuthClient({
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        accountType: { type: 'string' },
        businessName: { type: 'string' },
        role: { type: 'string', input: false },
        sellerStatus: { type: 'string', input: false },
      },
    }),
  ],
});
