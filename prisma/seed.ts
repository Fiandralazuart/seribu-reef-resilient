import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient, UserRole } from "../generated/prisma";

const prisma = new PrismaClient();

async function main() {
	const email = process.env.ADMIN_EMAIL;
	const password = process.env.ADMIN_PASSWORD;

	if (!email || !password) {
		throw new Error("ADMIN_EMAIL dan ADMIN_PASSWORD wajib diatur");
	}

	const hashedPassword = await bcrypt.hash(password, 12);

	const user = await prisma.user.upsert({
		where: {
			email,
		},
		update: {},
		create: {
			name: "Admin",
			email,
			password: hashedPassword,
			role: UserRole.ADMIN,
			isActive: true,
			emailVerified: true,
		},
		select: {
			id: true,
			name: true,
			email: true,
			role: true,
		},
	});

	console.log("Admin account ready:", user);
}

main()
	.catch((error) => {
		console.error("Failed to seed admin account:", error);
		process.exitCode = 1;
	})
	.finally(async () => {
		await prisma.$disconnect();
	});