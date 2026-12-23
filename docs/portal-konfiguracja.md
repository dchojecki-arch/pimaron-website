# Portal pracownika – konfiguracja i odbiór (etap 1)

Portal jest wyłączony, dopóki strona nie dostanie dwóch ustawień Microsoft (punkt 3). Do tego czasu pod adresem `/pl/portal/login` widać komunikat „Logowanie w przygotowaniu”.

Kolejność: grupy → aplikacja w Microsoft Entra → ustawienia funkcji serwerowej → ustawienia strony → testy.

## 1. Grupy w Microsoft 365

Trzy grupy zabezpieczeń (typ „Zabezpieczenia”, nie „Microsoft 365”):

| Grupa | Kafelek w portalu |
| --- | --- |
| `Portal-ECP-Pimaron` | ECP PIMARON |
| `Portal-ECP-Exact` | ECP EXACT |
| `Portal-HR` | PIMARON HR |

Dla każdej grupy zapisz jej **identyfikator obiektu** (Object ID). Będzie potrzebny w punkcie 3.

Członkostwo musi być bezpośrednie. Grupa włożona do grupy nie jest brana pod uwagę.

## 2. Aplikacja w Microsoft Entra

W centrum administracyjnym Microsoft Entra, w sekcji rejestracji aplikacji (App registrations), utwórz nową rejestrację. Nazwy pozycji menu mogą się nieznacznie różnić w zależności od wersji portalu.

1. Nazwa: `PIMARON Portal pracownika`.
2. Obsługiwane typy kont: tylko konta w tym katalogu organizacji (jedna dzierżawa).
3. Identyfikator URI przekierowania: platforma **Aplikacja jednostronicowa (SPA)**, adres `https://pimaron.bolt.host/pl/portal/login`.
   Po przeniesieniu strony na pimaron.pl dodaj drugi adres: `https://pimaron.pl/pl/portal/login`.
   Wystarczy jeden adres na domenę. Wersje `/en/` i `/de/` wracają przez ten sam adres.
4. Konfiguracja tokenu (Token configuration) → dodaj oświadczenie grup (Add groups claim) → zaznacz **Grupy zabezpieczeń** → dla tokenu **ID** wybierz **Identyfikator grupy** (Group ID).
5. Ze strony „Przegląd” zapisz dwie wartości:
   - **Identyfikator aplikacji (klienta)**,
   - **Identyfikator katalogu (dzierżawy)**.

Nie tworzy się żadnego klucza tajnego (client secret). Ta aplikacja go nie potrzebuje.

## 3. Ustawienia

Obie wartości z punktu 2.5 są publicznymi identyfikatorami, nie hasłami.

**Strona (zmienne środowiskowe przy budowaniu):**

| Nazwa | Wartość |
| --- | --- |
| `VITE_ENTRA_TENANT_ID` | identyfikator katalogu (dzierżawy) |
| `VITE_ENTRA_CLIENT_ID` | identyfikator aplikacji (klienta) |

**Funkcja serwerowa `portal-systems` (sekrety Supabase):**

| Nazwa | Wartość |
| --- | --- |
| `ENTRA_TENANT_ID` | identyfikator katalogu (dzierżawy) |
| `ENTRA_CLIENT_ID` | identyfikator aplikacji (klienta) |
| `PORTAL_GROUP_ECP_PIMARON` | identyfikator obiektu grupy `Portal-ECP-Pimaron` |
| `PORTAL_URL_ECP_PIMARON` | adres systemu ECP PIMARON (musi zaczynać się od `https://`) |
| `PORTAL_GROUP_ECP_EXACT` | identyfikator obiektu grupy `Portal-ECP-Exact` |
| `PORTAL_URL_ECP_EXACT` | adres systemu ECP EXACT |
| `PORTAL_GROUP_HR` | identyfikator obiektu grupy `Portal-HR` |
| `PORTAL_URL_HR` | adres systemu PIMARON HR |

System, któremu brakuje grupy albo adresu, nie pojawia się w portalu, a funkcja zapisuje w logach nazwę brakującego ustawienia. Zmiana adresu systemu (np. po przejściu z adresu roboczego Base44 na docelowy) to zmiana jednego sekretu, bez przebudowy strony.

Funkcja `portal-systems` musi być wdrożona w tym samym projekcie Supabase, z którego korzysta strona.

## 4. Lista odbioru

Po wdrożeniu, na `https://pimaron.bolt.host/pl/portal/login`:

- [ ] Konto w jednej grupie widzi jeden kafelek.
- [ ] Konto we wszystkich trzech grupach widzi trzy kafelki w kolejności: ECP PIMARON, ECP EXACT, PIMARON HR.
- [ ] Konto bez żadnej grupy widzi komunikat o braku dostępów z adresem office.s@pimaron.com.
- [ ] Prywatne konto Microsoft (spoza firmy) nie może się zalogować.
- [ ] Kafelek otwiera system w nowej karcie.
- [ ] „Wyloguj” wraca na stronę logowania, a wejście wprost na `/pl/portal/dashboard` po wylogowaniu przenosi na logowanie.
- [ ] Usunięcie konta z grupy chowa kafelek po ponownym zalogowaniu.
- [ ] Logowanie działa także z `/en/portal/login` i `/de/portal/login`.

## 5. Czego portal nie robi w etapie 1

- Nie loguje do samych systemów. Po kliknięciu kafelka system pyta o dotychczasowy login i hasło. Logowanie Microsoft w systemach to etapy 2–4 (ECP PIMARON, ECP EXACT, PIMARON HR).
- Ukryty kafelek nie blokuje dostępu do systemu komuś, kto zna jego adres i ma w nim konto. Tę blokadę dają dopiero etapy 2–4.
- Zmiana członkostwa w grupie jest widoczna po ponownym zalogowaniu lub po około godzinie.
