-- ============================================================================
-- 財團法人新竹市天主教仁愛社會福利基金會｜故事好幫手 後台總資料庫 SQL 建表規格
-- 用途：供仁愛資訊組或官網維護廠商（遠振資訊 A-Cart 系統）直接嫁接內部資料庫使用
-- ============================================================================

CREATE TABLE IF NOT EXISTS renai_stories_master (
    record_id          VARCHAR(32)  PRIMARY KEY COMMENT '紀錄唯一編號 (例: RA-20261209-01)',
    created_date       DATE         NOT NULL    COMMENT '一線填寫日期',
    service_pillar     VARCHAR(64)  NOT NULL    COMMENT '三大支柱 (附設晨曦發展中心/仁愛社會福利基金會/仁啟小型住宿所)',
    unit_name          VARCHAR(64)  NOT NULL    COMMENT '組別或據點名稱 (例: 展藝組、西大據點)',
    author_title       VARCHAR(64)  DEFAULT ''  COMMENT '填表人稱呼與職稱 (《仁愛之聲》季刊署名用)',
    protagonist_alias  VARCHAR(64)  NOT NULL    COMMENT '去識別化主角化名或群體稱呼',
    raw_story          TEXT         NOT NULL    COMMENT '一線白話故事原文 (已自動分離負面抱怨卡點)',
    web_news_draft     MEDIUMTEXT               COMMENT '自動排版之仁愛官網最新消息初稿',
    quarterly_draft    MEDIUMTEXT               COMMENT '自動排版之《仁愛之聲》季刊專欄初稿',
    a11y_alt_text_21   VARCHAR(512) NOT NULL    COMMENT 'MODA 無障礙 2.1 A級圖片方位替代文字圖說',
    private_needs      TEXT                     COMMENT '【嚴禁公開】私下傳遞給專資部/公事組之現場卡點與器材微需求',
    sdg_codes          VARCHAR(255) DEFAULT ''  COMMENT '對應仁愛官方五大核心 SDGs 指標代碼',
    postal_account     CHAR(8)      NOT NULL    COMMENT '自動防呆分流郵局劃撥帳號 (50037774/50108020/10000745/50046446)',
    permit_doc_no      VARCHAR(64)  DEFAULT ''  COMMENT '衛部救字勸募許可文號 (選用 50108020 專案勸募時必填)',
    dispatch_status    VARCHAR(32)  DEFAULT '1_待後台接球' COMMENT '接球狀態 (1_待後台接球 / 2_已接球處理中 / 3_資源已到位)',
    owner_department   VARCHAR(128) DEFAULT ''  COMMENT '後場主責接球單位 (專業資源部 / 公共事務組分機1688 / 組長)',
    backstage_reply    TEXT                     COMMENT '回饋給前場一線老師之處理進度 (實現從人出發回到人閉環)',
    updated_at         TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
