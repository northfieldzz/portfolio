export const site = {
  name: "northfield",
  role: "Software / OSS / Infrastructure",
  description:
    "面白い仕組みを自分でつくり、動かし、ログや計測で確かめる。ソフトウェアもホームラボも、試した過程を記録しています。",
  github: "https://github.com/northfieldzz",
  organization: "https://github.com/kanmon-hq",
  zenn: "https://zenn.dev/northfield",
  homelab: {
    description:
      "Raspberry Piのクラスタでk3s構築やAnsibleによる自動化に取り組み、keepalived / VRRPのフェイルオーバーをログやパケットから検証しています。",
    topics: [
      "Raspberry Pi",
      "k3s",
      "Ansible",
      "keepalived / VRRP",
      "tcpdump / logs",
      "Prometheus / Grafana",
      "Loki / Tempo",
    ],
  },
  discord: {
    description:
      "ゲームで遊んだり、通話で話したり、配信やアニメを一緒に見たり。気負わず集まれる場所です。",
    topics: ["PCゲーム", "ボイスチャット", "同時視聴"],
    inviteUrl: "https://discord.gg/WbshTcg3Xe",
  },
};

export const projects = [
  {
    name: "Tollgate",
    category: "API GATEWAY",
    description:
      "APIキー管理とレート制限を担う、汎用リバースプロキシ。認証や利用制御を各サービスで重複して実装しないためのOSSです。",
    tags: ["Go", "API keys", "Rate limiting"],
    link: "https://github.com/northfieldzz/tollgate",
  },
  {
    name: "Kura",
    category: "LLM GATEWAY",
    description:
      "複数のサービスからLLMを利用するためのゲートウェイ。テナントごとの予算管理など、LLM利用まわりの責務をまとめます。",
    tags: ["Go", "LLM", "Budget guard"],
    link: "https://github.com/northfieldzz/kura",
  },
  {
    name: "Portico",
    category: "MCP GATEWAY",
    description:
      "複数のMCPサーバーへの接続をまとめる、マルチテナント対応ゲートウェイ。",
    tags: ["MCP", "Gateway", "Multi-tenant"],
    link: "https://github.com/kanmon-hq/portico",
  },
];

export const zennArticles = [
  {
    title: "Tollgate開発記(3) 平文キーは残さないしヘッダー矛盾したら403を返すようにした",
    date: "2026-12-13",
    category: "DEVELOPMENT LOG",
    link: `${site.zenn}/articles/tollgate-dev-03-key-security-failfast`,
  },
  {
    title: "Tollgate開発記(2) ローカルでDocker立てたくないのでSQLiteからクラウドNoSQLまで乗せてみた",
    date: "2026-12-12",
    category: "DEVELOPMENT LOG",
    link: `${site.zenn}/articles/tollgate-dev-02-multi-storage`,
  },
  {
    title: "Unkeyとかあるけど重いのでGoでAPIキー管理ゲートウェイ「Tollgate」を作った話",
    date: "2026-12-11",
    category: "DEVELOPMENT LOG",
    link: `${site.zenn}/articles/tollgate-dev-01-why-i-built-it`,
  },
];
