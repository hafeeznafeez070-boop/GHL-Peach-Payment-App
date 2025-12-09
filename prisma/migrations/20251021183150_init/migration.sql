-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "ghlAccountId" TEXT NOT NULL,
    "ghlAccessToken" TEXT NOT NULL,
    "peachToken" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);
