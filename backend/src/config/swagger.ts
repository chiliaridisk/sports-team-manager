import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Sports Team Manager API',
      version: '1.0.0',
      description: 'API για τη διαχείριση αθλητικής ομάδας μπάσκετ',
    },
    servers: [{ url: 'http://localhost:5000' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
      schemas: {
        Player: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6af2a0463a707a15df6e0e28' },
            user: { type: 'string', example: '6af29f7e3a707a15df6e0e27' },
            position: { type: 'string', enum: ['PG', 'SG', 'SF', 'PF', 'C'], example: 'PG' },
            age: { type: 'number', example: 22 },
            jerseyNumber: { type: 'number', example: 7 },
            height: { type: 'number', example: 185 },
            status: { type: 'string', enum: ['active', 'injured'], example: 'active' },
          },
        },
        Training: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6af2b1c3a707a15df6e0e30' },
            title: { type: 'string', example: 'Αντοχή και ταχύτητα' },
            date: { type: 'string', format: 'date-time', example: '2026-12-05T18:00:00Z' },
            location: { type: 'string', example: 'Γήπεδο Α' },
            description: { type: 'string', example: 'Δουλειά στα πόδια' },
            createdBy: { type: 'string', example: '6ac708a747189783ccea8272' },
          },
        },
         Match: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6af3c2d4a707a15df6e0e41' },
            opponent: { type: 'string', example: 'Άρης' },
            date: { type: 'string', format: 'date-time', example: '2026-12-05T19:00:00Z' },
            location: { type: 'string', example: 'Γήπεδο Α' },
            isHome: { type: 'boolean', example: true },
            result: {
              type: 'object',
              properties: {
                ourScore: { type: 'number', example: 85 },
                opponentScore: { type: 'number', example: 79 },
              },
            },
            createdBy: { type: 'string', example: '6ac708a747189783ccea8272' },
          },
        },
          Task: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6af4d3e5a707a15df6e0e52' },
            title: { type: 'string', example: '100 βολές' },
            description: { type: 'string', example: 'Μετά την προπόνηση' },
            training: { type: 'string', example: '6af2b1c3a707a15df6e0e30' },
            assignedTo: { type: 'string', example: '6af2a0463a707a15df6e0e28' },
            status: { type: 'string', enum: ['pending', 'done'], example: 'pending' },
            dueDate: { type: 'string', format: 'date-time', example: '2026-12-10T18:00:00Z' },
            createdBy: { type: 'string', example: '6ac708a747189783ccea8272' },
          },
        },
        PlayerStat: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6af5e4f6a707a15df6e0e63' },
            player: { type: 'string', example: '6af2a0463a707a15df6e0e28' },
            match: { type: 'string', example: '6af3c2d4a707a15df6e0e41' },
            minutes: { type: 'number', example: 32 },
            points: { type: 'number', example: 18 },
            rebounds: { type: 'number', example: 5 },
            assists: { type: 'number', example: 7 },
            createdBy: { type: 'string', example: '6ac708a747189783ccea8272' },
          },
        },
        Averages: {
          type: 'object',
          properties: {
            games: { type: 'number', example: 3 },
            minutes: { type: 'number', example: 30.5 },
            points: { type: 'number', example: 17.3 },
            rebounds: { type: 'number', example: 4.7 },
            assists: { type: 'number', example: 6.1 },
          },
        },
      },
      
    },
  },
  apis: ['./src/routes/*.ts'],
});