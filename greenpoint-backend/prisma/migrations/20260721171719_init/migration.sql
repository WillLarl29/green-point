-- CreateTable
CREATE TABLE "RecyclingCenter" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "materiales" TEXT NOT NULL,
    "lat" REAL NOT NULL,
    "lng" REAL NOT NULL,
    "horario" TEXT NOT NULL,
    "contacto" TEXT NOT NULL,
    "plan" TEXT NOT NULL DEFAULT 'GRATIS',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
