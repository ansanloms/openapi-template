新規ユーザを登録する。

登録処理の流れは次のとおり。

```mermaid
sequenceDiagram
  participant Client as クライアント
  participant API
  participant DB
  Client->>API: ユーザ登録を要求する
  API->>DB: ユーザを保存する
  DB-->>API: 保存結果
  API-->>Client: 登録したユーザを返す
```
