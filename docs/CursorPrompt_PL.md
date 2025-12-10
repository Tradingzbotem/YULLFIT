💡 Prompt dla Cursor AI

(wklej go w Cursorze w projekcie YullFit, a AI poprawi tylko konfigurację środowiska na Vercel)

Prompt (PL)

🔧 Napraw konfigurację połączenia z bazą danych w projekcie YullFit:

Sprawdź w pliku .env.local lub .env czy istnieje zmienna POSTGRES_URL (lub DATABASE_URL).

Zamień jej wartość na poniższy connection string (to właściwa baza Neon używana lokalnie):

postgresql://neondb_owner:<TWOJE_HASŁO>@ep-round-darkness-a4jon8e8.us-east-1.aws.neon.tech/neondb?sslmode=require


Następnie otwórz Vercel → Project → Settings → Environment Variables, znajdź POSTGRES_URL i podmień tam wartość na ten sam connection string.

Zapisz zmiany i zrób Redeploy Production.

Po deployu sprawdź w https://yull-fit.vercel.app/api/health, czy hostFromEnv = ep-round-darkness-a4jon8e8.us-east-1.aws.neon.tech. Jeśli tak, to rejestracja powinna działać bez błędu REGISTER_500.

📍 Uwaga:
Nie zmieniaj nic w kodzie Prisma ani schematach — lokalna konfiguracja jest poprawna.
Problem był wyłącznie w tym, że Vercel używał starego connection stringa z wcześniejszego projektu Neon.



