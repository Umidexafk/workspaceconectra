// Mock Prisma client for frontend-only development
const mockPrisma = {
  waitlist: {
    findUnique: async ({ where }: { where: { email: string } }) => {
      // Mock implementation - in a real app this would query the database
      const mockWaitlist = [
        { id: 1, email: "test@example.com", joined_at: new Date() },
      ];
      return mockWaitlist.find(item => item.email === where.email) || null;
    },
    create: async ({ data }: { data: { email: string } }) => {
      // Mock implementation - in a real app this would insert into the database
      return {
        id: Math.floor(Math.random() * 1000),
        email: data.email,
        joined_at: new Date(),
      };
    },
  },
};

export { mockPrisma as prisma };