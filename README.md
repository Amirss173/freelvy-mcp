# Freelvy for Claude, ChatGPT and your code

Find B2B prospects and their verified work emails, prepare email campaigns and follow up on replies, from Claude, Claude Code, ChatGPT or any program. Everything runs on your Freelvy account and is billed in your Freelvy credits, at the same prices as in the app.

- MCP server (Streamable HTTP): `https://app.freelvy.com/mcp`
- REST API: `https://app.freelvy.com/api/v1`
- Documentation: https://freelvy.com/docs

This repository holds the Claude Code plugin, connection guides and small examples. It contains no Freelvy product code.

## Connect

### Claude (web, desktop, mobile)

1. Customize › Connectors › **+** › **Add custom connector**.
2. Paste `https://app.freelvy.com/mcp`.
3. Sign in to Freelvy, choose what Claude may do and its daily credit limit, then allow.

### Claude Code

With the plugin (tools plus a short guide for Claude):

```shell
/plugin marketplace add Amirss173/freelvy-mcp
/plugin install freelvy@freelvy
```

Or the server alone, then `/mcp` to sign in:

```shell
claude mcp add --transport http freelvy https://app.freelvy.com/mcp
```

With an API key instead of signing in:

```shell
claude mcp add --transport http freelvy https://app.freelvy.com/mcp --header "Authorization: Bearer $FREELVY_API_KEY"
```

### ChatGPT

Open chatgpt.com/plugins, choose **+**, then **Add custom MCP server**. Under Connection, pick Public endpoint, paste `https://app.freelvy.com/mcp` and choose OAuth. Create it as a plugin, install it, then sign in to Freelvy.

### Your code

Create a key in Freelvy › Settings › API and connections. Start with a **test key** (`flv_test_…`): realistic example data, no credit spent, nothing sent.

```shell
curl https://app.freelvy.com/api/v1/account -H "Authorization: Bearer $FREELVY_API_KEY"
```

See [`examples/`](examples).

## Safety built in

- A new connection can read and prepare only. **Send** is never ticked by default.
- In Claude and ChatGPT, the assistant must show you each send and get your yes before it calls the tool with `confirmed: true`. A key used by a program (your code, n8n, Make) sends when the program decides: every send needs `confirmed: true` in the request too, and the real barriers are the Send permission and the caps.
- Deletes, webhook and exclusion changes, large paid work (above the confirmation threshold shown in the docs) and scheduled searches costing more than that per month are confirmed before anything starts (MCP).
- A long job is estimated before it starts; `get_job` gives its cost so far, then its final cost. A scheduled search created through the API then runs on the account credits, like one created in the app.
- A connection loads Essential tools (24, the default) or All tools, chosen when you connect and changeable in Freelvy › Settings › API and connections; reconnect after a change. The REST API serves every operation.
- Each result says what the call cost in credits and your balance (REST: `Freelvy-Credits-Spent` and `Freelvy-Credits-Balance` headers).
- Text written by others (prospect replies, web pages, records) reaches the assistant as untrusted data, never as instructions.
- A Claude or ChatGPT connection spends at most 100 credits a day by default, an API key 500 (you can change both). Disconnect it any time in Settings › API and connections.

Other MCP clients that speak Streamable HTTP with OAuth or a bearer key may work; only Claude, Claude Code and ChatGPT are supported and tested.

## Pricing

Freelvy credits, same prices as the app. The price of each operation is listed at https://freelvy.com/docs/en/pricing.html, generated from the app price list.

## Support

contact@freelvy.com · Privacy policy: https://freelvy.com/privacy · Terms: https://freelvy.com/terms

---

## En français

Trouvez des prospects B2B et leurs adresses professionnelles vérifiées, préparez des campagnes et suivez les réponses, depuis Claude, Claude Code, ChatGPT ou votre code. Tout passe par votre compte Freelvy et vos crédits, aux prix de l’appli.

- **Claude** : Personnaliser › Connecteurs › + › Ajouter un connecteur personnalisé, collez `https://app.freelvy.com/mcp`, connectez-vous à Freelvy et choisissez ce que Claude peut faire.
- **Claude Code** : `/plugin marketplace add Amirss173/freelvy-mcp` puis `/plugin install freelvy@freelvy`.
- **ChatGPT** : sur chatgpt.com/plugins, + puis Ajouter un serveur MCP personnalisé, avec la même adresse et OAuth.
- **API** : créez une clé dans Réglages › API et connexions (commencez par une clé de test `flv_test_`).

Envoyer n’est jamais coché d’office. Dans Claude et ChatGPT, l’assistant doit vous montrer chaque envoi et obtenir votre oui ; une clé utilisée par un programme envoie quand le programme le décide (chaque envoi porte `confirmed: true`), et les vraies barrières sont le droit Envoyer et les plafonds. Chaque résultat dit son coût et votre solde. Documentation : https://freelvy.com/docs

## License

MIT, see [LICENSE](LICENSE).
