import type {
  GoalAttributionType,
  GoalBaseType,
  GoalDirectionType,
  GoalMetricFamilyType,
  GoalPayeeType,
  GoalPeriodType,
  GoalSplitType,
  GoalSubjectKindType,
  GoalTierKindType,
  GoalVisibilityType,
  BotAccessType,
  BotActionType,
  BotConfigType,
  BotConflictKindType,
  BotConflictSeverityType,
  BotContactTrustType,
  BotDocumentType,
  BotKnowledgeSourceType,
  BotModeType,
  BotPurposeType,
  BotStepType,
  BotStockModeType,
  ChannelScheduledStatusType,
  ClasifTypeKey,
  MailSupplierMetaType,
  RecurrenceErrorCode,
  WappLegacyPartyFieldType,
} from "./types";

export const MODE_CREATE = "create";
export const MODE_NEW = "new";
export const MODE_EDIT = "edit";
export const MODE_VIEW = "view";
export const MODE_MAXMIN = "maxmin";
export const MODE_DELETE = "delete";
export const MODE_NEXT = "next";
export const MODE_STAMP = "stamp";
export const MODE_RETURN = "return";
export const MODE_IMPORT = "import";
export const MODE_MANUAL = "manual";
export const MODE_MANAGE_SUBSCRIPTION = "manageSubscription";
export const MODE_PAY_SUBSCRIPTION = "paySubscription";

export const STATUS_REJECTED = "rejected";
export const STATUS_CANCELLED = "cancelled";
export const STATUS_DELETED = "deleted";
export const STATUS_UNACTIVE = "unactive";
export const STATUS_ACTIVE = "active";
export const STATUS_IN_PROGRESS = "in_progress";
export const STATUS_AUTHORIZED = "authorized";
export const STATUS_FINISHED = "finished";
export const STATUS_PAID = "paid";
export const STATUS_RESERVED = "reserved";

export const STATUS_NUMBER_REJECTED = -3;
export const STATUS_NUMBER_CANCELLED = -2;
export const STATUS_NUMBER_DELETED = -1;
export const STATUS_NUMBER_UNACTIVE = 0;
export const STATUS_NUMBER_ACTIVE = 1;
export const STATUS_NUMBER_IN_PROGRESS = 2;
export const STATUS_NUMBER_AUTHORIZED = 3;
export const STATUS_NUMBER_FINISHED = 4;
export const STATUS_NUMBER_PAID = 5;
export const STATUS_NUMBER_RESERVED = 6;
export const STATUS_NUMBER_TEMPORARY = 7;

export const RECORD_BIT = "bit";
export const RECORD_DOC = "doc";
export const RECORD_RECORD = "record";
export const RECORD_BITACORA = "bitacora";
export const RECORD_RECORDS = "records";
export const RECORD_FOLDERS = "folders";

// Conceptos de entidades relacionadas: cada uno es una pestaña del
// formulario de parties (Mascotas, Vehículos…).
export const CONCEPT_CLAS_ENTITY = "entity";
export const CONCEPT_TYPE_PARTY_ENTITY = "party_entity";
export const FORM_ENTITIES = "partyentities";

// orders_entity_mode: cómo se elige la entidad en ventas/pedidos.
export const ORDER_ENTITY_MODE_NONE = "none";
export const ORDER_ENTITY_MODE_DOCUMENT = "document";
export const ORDER_ENTITY_MODE_LINE = "line";

// orders_cancel_mode / po_cancel_mode: qué pasa con pagos y notas de crédito al cancelar.
export const CANCEL_MODE_BLOCK = "block";
export const CANCEL_MODE_CASCADE = "cascade";

export const OS_ANDROID = "android";
export const OS_IOS = "ios";

export const SIZE_FULLSCREN = "fullscreen";

export const FILETYPE_PDF = "pdf";
export const FILETYPE_IMAGE = "image";
export const FILETYPE_OTHER = "other";

export const TYPE_ORDERS = "orders";
export const TYPE_RECURRENCES = "recurrences";

export const RECURRENCE_DAILY = "daily";
export const RECURRENCE_WEEKLY = "weekly";
export const RECURRENCE_BIWEEKLY = "biweekly";
export const RECURRENCE_MONTHLY = "monthly";
export const RECURRENCE_BIMONTHLY = "bimonthly";
export const RECURRENCE_QUARTERLY = "quarterly";
export const RECURRENCE_SEMIANNUAL = "semiannual";
export const RECURRENCE_ANNUAL = "annual";

export const RECURRENCE_FREQUENCY_OPTIONS: {
  value: string;
  label: string;
}[] = [
  { value: RECURRENCE_ANNUAL, label: "Anual" },
  { value: RECURRENCE_SEMIANNUAL, label: "Semestral" },
  { value: RECURRENCE_QUARTERLY, label: "Trimestral" },
  { value: RECURRENCE_BIMONTHLY, label: "Bimestral" },
  { value: RECURRENCE_MONTHLY, label: "Mensual" },
  { value: RECURRENCE_BIWEEKLY, label: "Quincenal" },
  { value: RECURRENCE_WEEKLY, label: "Semanal" },
  { value: RECURRENCE_DAILY, label: "Diario" },
];

export const RECURRENCE_FREQUENCY_LABELS: Record<string, string> =
  RECURRENCE_FREQUENCY_OPTIONS.reduce(
    (acc, opt) => {
      acc[opt.value] = opt.label;
      return acc;
    },
    {} as Record<string, string>,
  );

// Motivo por el que se detuvo una recurrencia -> clave i18n del mensaje que le
// dice al usuario qué corregir. El backend guarda el código en errorcode_rec.
export const RECURRENCE_ERROR_KEYS: Record<RecurrenceErrorCode, string> = {
  customer: "recErrorCustomer",
  billing: "recErrorBilling",
  company: "recErrorCompany",
  stamping: "recErrorStamping",
  stock: "recErrorStock",
  product: "recErrorProduct",
  template: "recErrorTemplate",
  unknown: "recErrorUnknown",
};

// CFDI 4.0 factura global (público en general): catálogos c_Periodicidad y
// c_Meses del SAT, más los valores fijos que el nodo InformacionGlobal obliga
// a usar en el receptor.
export const CFDI_GLOBAL_RFC = "XAXX010101000";
export const CFDI_GLOBAL_CFDIUSE = "S01";
export const CFDI_GLOBAL_TAX_REGIME = "616";
export const CFDI_GLOBAL_PAYMETHOD = "PUE";

// Receptor residente en el extranjero: RFC genérico que, en vez de régimen y
// CP propios, pide su número de registro tributario y su país de residencia.
export const CFDI_FOREIGN_RFC = "XEXX010101000";

// Relación de una venta con otros CFDI (orders_relations.relationtype_orrel) y
// las claves de c_TipoRelacion que aplican a un comprobante de ingreso.
export const CFDI_RELATION = "cfdi";
export const CFDI_INVOICE_RELATION_TYPES = ["02", "04", "06", "07"] as const;

export const CFDI_GLOBAL_PERIODICITY_OPTIONS: {
  value: string;
  label: string;
}[] = [
  { value: "01", label: "Diaria" },
  { value: "02", label: "Semanal" },
  { value: "03", label: "Quincenal" },
  { value: "04", label: "Mensual" },
  { value: "05", label: "Bimestral" },
];

// 01-12 son meses; 13-18 son bimestres y sólo aplican con periodicidad 05.
export const CFDI_GLOBAL_MONTH_OPTIONS: {
  value: string;
  label: string;
}[] = [
  { value: "01", label: "Enero" },
  { value: "02", label: "Febrero" },
  { value: "03", label: "Marzo" },
  { value: "04", label: "Abril" },
  { value: "05", label: "Mayo" },
  { value: "06", label: "Junio" },
  { value: "07", label: "Julio" },
  { value: "08", label: "Agosto" },
  { value: "09", label: "Septiembre" },
  { value: "10", label: "Octubre" },
  { value: "11", label: "Noviembre" },
  { value: "12", label: "Diciembre" },
  { value: "13", label: "Enero-Febrero" },
  { value: "14", label: "Marzo-Abril" },
  { value: "15", label: "Mayo-Junio" },
  { value: "16", label: "Julio-Agosto" },
  { value: "17", label: "Septiembre-Octubre" },
  { value: "18", label: "Noviembre-Diciembre" },
];

export const ORDER_TYPE_LABELS: Record<number, string> = {
  1: "Cotización",
  2: "Pedido",
  3: "Factura",
  4: "Ticket",
  5: "Bonificación",
  6: "Devolución",
};

export const TYPE_PROJECTS = "projects";
export const TYPE_POS = "pos";
export const TYPE_PO = "po";
export const TYPE_PARTY = "party";
export const TYPE_AI = "AI";

export const VAR_TYPE_STRING = "string";
export const VAR_TYPE_BOOLEAN = "boolean";
export const VAR_TYPE_NUMBER = "number";
export const VAR_TYPE_OBJECT = "object";
export const VAR_TYPE_EMPTY_STRING = "";

export const FORM_MAIN = "main";
export const FORM_ACTIVITY = "activity";
export const FORM_ADDRESSES = "addresses";
export const FORM_CONTACTS = "contacts";
export const FORM_PIPELINE = "pipelines";
export const FORM_RECORDS = "records";
export const FORM_FISCAL = "fiscal";
export const FORM_STATS = "stats";
export const FORM_OTHER = "other";
export const FORM_ACCOUNTING = "accounting";
export const FORM_ATTENDANCE = "attendance";
export const FORM_PRICELISTS = "pricelists";

export const MAILSUPPLIER_GMAIL = "gmail";
export const MAILSUPPLIER_OUTLOOK = "outlook";
export const MAILSUPPLIER_OTHER = "other";

export const MAILSUPPLIER_META: Record<string, MailSupplierMetaType> = {
  [MAILSUPPLIER_GMAIL]: { label: "Gmail", color: "#ea4335" },
  [MAILSUPPLIER_OUTLOOK]: { label: "Outlook", color: "#0078d4" },
};
export const MAILSUPPLIER_NEUTRAL_COLOR = "#6c757d";

export const MAIL_ACCOUNTS_STORAGE_KEY = "apes.mailAccounts";

export const MAILSECURITY_SSL = "ssl";
export const MAILSECURITY_STARTTLS = "starttls";
export const MAILSECURITY_NONE = "none";

// Sección Digital. Los permisos se resuelven por idmm2; idmm solo documenta dónde vive.
export const MAILMENU_IDMM = 10;
export const MAILMENU_IDMM2 = 25;

export const TOOLS_IDMM = 11;
export const OCR_IDMM2 = 38;
export const SATCHECK_IDMM2 = 43;
export const RESTAURANT_IDMM = 12;
export const RESTAURANT_ORDERS_IDMM2 = 39;
export const KITCHEN_IDMM2 = 40;

export const MAILFOLDER_INBOX = "INBOX";
export const MAILFOLDER_SENT = "SENT";
export const MAILFOLDER_DRAFTS = "DRAFTS";
export const MAILFOLDER_TRASH = "TRASH";
export const MAILFOLDER_SPAM = "SPAM";
export const MAILFOLDER_ARCHIVE = "ARCHIVE";

export const CONCEPT_MAIN = "main";
export const CONCEPT_FORM = "form";
export const CONCEPT_PRODUCTS = "product";

// clasifications.type_clas: a qué documentos aplica cada clase/subclase.
export const CLASIF_TYPES = [
  "party",
  "product",
  "warehouse",
  "purchase",
  "vetamodule",
  "vetabrand",
] as const;

export const CLASIF_TYPE_LABEL_KEYS: Record<ClasifTypeKey, string> = {
  party: "contacts",
  product: "products",
  warehouse: "warehouses",
  purchase: "purchasesAndExpenses",
  vetamodule: "vetaModulesClasif",
  vetabrand: "vetaBrandsClasif",
};

export const isClasifType = (type: string): type is ClasifTypeKey =>
  (CLASIF_TYPES as readonly string[]).includes(type);

export const VIEW_BOARD = "board";
export const VIEW_GALLERY = "gallery";
export const VIEW_TABLE = "table";

export const ROLE_LABELS: Record<string, string> = {
  admin: "Admin",
  team: "Equipo",
  agent: "Agente",
};

// users.type_party: quién es el usuario, no a qué empresa pertenece.
export const USERPARTY_INTERNAL = 1;
export const USERPARTY_EXTERNAL = 2; // portal de clientes/proveedores
export const USERPARTY_AI = 3; // agentes automatizados

// comissions.type_com: sobre qué evento del producto se calcula la comisión.
export const COMISSION_TYPE_PAYED = "payedbyproduct";
export const COMISSION_TYPE_SOLD = "soldbyproduct";

export const COMISSION_SPLIT_FULL = "full";
export const COMISSION_SPLIT_BY_AGENT = "byagent";

export const COMISSION_MATCH_ANY = "any";
export const COMISSION_MATCH_TEAM = "team";

export const COMMISSIONSMENU_IDMM2 = 27;

export const GOAL_ACTION_VIEW = "goals_view";
export const GOAL_ACTION_MANAGE = "goals_manage";
export const GOAL_ACTION_CAPTURE = "goals_capture";

// goals.status_goal
export const GOAL_STATUS_DELETED = 0;
export const GOAL_STATUS_ACTIVE = 1;
export const GOAL_STATUS_PAUSED = 2;

export const GOAL_SUBJECTS: GoalSubjectKindType[] = [
  "agent",
  "team",
  "company",
  "warehouse",
  "customer",
];
export const GOAL_ATTRIBUTIONS: GoalAttributionType[] = [
  "participation",
  "agent_field",
  "captured_by",
  "customer_owner",
];
export const GOAL_PERIODS: GoalPeriodType[] = ["week", "month", "quarter", "year", "custom"];
export const GOAL_VISIBILITIES: GoalVisibilityType[] = ["self", "ranking", "all"];
export const GOAL_SPLITS: GoalSplitType[] = ["full", "equal"];
export const GOAL_BASES: GoalBaseType[] = ["subtotal", "total"];
export const GOAL_DIRECTIONS: GoalDirectionType[] = ["min", "max"];
export const GOAL_METRIC_FAMILIES: GoalMetricFamilyType[] = [
  "sales",
  "products",
  "activity",
  "profit",
  "manual",
  "composite",
];
export const GOAL_PAYEES: GoalPayeeType[] = ["subject", "members_each", "members_split"];
export const GOAL_TIER_KINDS: GoalTierKindType[] = [
  "fixed",
  "pct_actual",
  "pct_excess",
  "per_unit",
  "commission",
];

export const ROLE_CUSTOMER = "customer";
export const ROLE_SUPPLIER = "supplier";
export const ROLE_RH = "rh";
export const ROLE_CONTACT = "contact";

export const ROLE_MAP: Record<string, { singular: string; plural: string }> = {
  suppliers: { singular: "Proveedor", plural: "Proveedores" },
  supplier: { singular: "Proveedor", plural: "Proveedores" },
  prospect: { singular: "Prospecto", plural: "Prospectos" },
  prospects: { singular: "Prospecto", plural: "Prospectos" },
  customer: { singular: "Cliente", plural: "Clientes" },
  customers: { singular: "Cliente", plural: "Clientes" },
  rh: { singular: "Colaborador", plural: "Colaboradores" },
  rhes: { singular: "Colaborador", plural: "Colaboradores" },
  contact: { singular: "Contacto", plural: "Contactos" },
  contacts: { singular: "Contacto", plural: "Contactos" },
};

export const MIME_MAP: Record<string, string> = {
  // Documentos
  "application/pdf": "PDF",
  "text/plain": "Texto",
  "application/msword": "Word (doc)",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "Word (docx)",
  "application/vnd.ms-excel": "Excel (xls)",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
    "Excel (xlsx)",
  "application/vnd.ms-powerpoint": "PowerPoint (ppt)",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation":
    "PowerPoint (pptx)",
  "application/rtf": "RTF",
  "application/vnd.oasis.opendocument.text": "ODT",
  "application/vnd.oasis.opendocument.spreadsheet": "ODS",
  "application/vnd.oasis.opendocument.presentation": "ODP",

  // Imágenes
  "image/png": "Imagen PNG",
  "image/jpeg": "Imagen JPEG",
  "image/jpg": "Imagen JPG",
  "image/gif": "GIF",
  "image/webp": "WebP",
  "image/svg+xml": "SVG",
  "image/bmp": "BMP",
  "image/tiff": "TIFF",
  "image/x-icon": "Icono (ICO)",

  // Audio
  "audio/mpeg": "MP3",
  "audio/wav": "WAV",
  "audio/ogg": "OGG",
  "audio/mp4": "Audio MP4",
  "audio/aac": "AAC",
  "audio/webm": "WebM Audio",

  // Video
  "video/mp4": "Video MP4",
  "video/mpeg": "Video MPEG",
  "video/ogg": "Video OGG",
  "video/webm": "Video WebM",
  "video/x-msvideo": "AVI",
  "video/quicktime": "MOV",
  "video/x-ms-wmv": "WMV",
  "video/x-flv": "FLV",

  // Archivos comprimidos
  "application/zip": "ZIP",
  "application/x-rar-compressed": "RAR",
  "application/x-7z-compressed": "7Z",
  "application/x-tar": "TAR",
  "application/gzip": "GZIP",
  "application/x-bzip2": "BZIP2",
  "application/x-apple-diskimage": "DMG",

  // Otros
  "application/json": "JSON",
  "application/xml": "XML",
  "application/javascript": "JavaScript",
  "text/html": "HTML",
  "text/css": "CSS",
  "text/csv": "CSV",
  "application/octet-stream": "Binario",
  "application/vnd.android.package-archive": "APK",
  "application/x-sh": "Script Shell",
  "application/x-python-code": "Python",
  "application/java-archive": "Java JAR",
  "application/pdf; charset=utf-8": "PDF UTF-8",
  "font/woff": "Fuente WOFF",
  "font/woff2": "Fuente WOFF2",
  "font/ttf": "Fuente TTF",
  "application/vnd.mozilla.xul+xml": "XUL",
  "application/epub+zip": "EPUB",
};

export const CALENDAR_EVENT_TYPE_REUNION = "Reunión";
export const CALENDAR_EVENT_TYPE_LLAMADA = "Llamada";
export const CALENDAR_EVENT_TYPE_DISPONIBILIDAD = "Disponibilidad";

export const CALENDAR_EVENT_TYPES = [
  CALENDAR_EVENT_TYPE_REUNION,
  CALENDAR_EVENT_TYPE_LLAMADA,
  CALENDAR_EVENT_TYPE_DISPONIBILIDAD,
];

export const TAB_BUDGET = "budget";
export const TAB_PROPERTY = "property";
export const TAB_STATS = "stats";

export const COLOR_PALETTE_NAMES: Record<string, string> = {
  graphColors: "Gráficas",
  systemStates: "Estados del sistema",
  vibrantSunset: "Atardecer vibrante",
  mysticForest: "Bosque místico",
  neonGalaxy: "Galaxia neón",
  earthClay: "Arcilla terrestre",
  auroraLights: "Luces de aurora",
  candySweet: "Dulce caramelo",
  freshCitrus: "Cítricos frescos",
  neutralManagement: "Neutros",
  humanResources: "Recursos humanos",
  allDifferent: "Colores diferentes",
  allDifferentPastel: "Pasteles diferentes",
};

export const CFDI_USES = [
  { code: "G01", name: "Adquisición de mercancías" },
  { code: "G02", name: "Devoluciones, descuentos o bonificaciones" },
  { code: "G03", name: "Gastos en general" },
  { code: "I01", name: "Construcciones" },
  { code: "I02", name: "Mobilario y equipo de oficina por inversiones" },
  { code: "I03", name: "Equipo de transporte" },
  { code: "I04", name: "Equipo de cómputo y accesorios" },
  { code: "I05", name: "Dados, troqueles, moldes, matrices y herramental" },
  { code: "I06", name: "Comunicaciones telefónicas" },
  { code: "I07", name: "Comunicaciones satelitales" },
  { code: "I08", name: "Otra maquinaria y equipo" },
  { code: "D01", name: "Honorarios médicos, dentales y gastos hospitalarios" },
  { code: "D02", name: "Gastos médicos por incapacidad o discapacidad" },
  { code: "D03", name: "Gastos funerales" },
  { code: "D04", name: "Donativos" },
  {
    code: "D05",
    name: "Intereses reales efectivamente pagados por créditos hipotecarios",
  },
  { code: "D06", name: "Aportaciones voluntarias al SAR" },
  { code: "D07", name: "Primas por seguros de gastos médicos" },
  { code: "D08", name: "Gastos de transportación escolar obligatoria" },
  {
    code: "D09",
    name: "Depósitos en cuentas para el ahorro, primas que tengan como base planes de pensiones",
  },
  { code: "D10", name: "Pagos por servicios educativos (colegiaturas)" },
  { code: "S01", name: "Sin efectos fiscales" },
];

export const GRID_SIZE = 10;

export const DASHBOARD_CATEGORIES = ["all", "general", "reports"];

export const VALID_CLOCK_TYPES = [
  "in",
  "break_start",
  "break_end",
  "out",
] as const;

export const CLOCK_TYPE_TO_STATUS: Record<string, string> = {
  in: "working",
  break_start: "onBreak",
  break_end: "working",
  out: "idle",
};

export const ATTENDANCE_RECORD_TYPE_LABEL_KEYS: Record<string, string> = {
  in: "arrival",
  break_start: "break",
  break_end: "finishBreak",
  out: "exit",
};

export const ATTENDANCE_SOURCE_WIDGET = "widget";
export const ATTENDANCE_SOURCE_MANUAL = "manual";
export const ATTENDANCE_SOURCE_IMPORT = "import";

export const ATTENDANCE_INCIDENCE_ONTIME = "ontime";
export const ATTENDANCE_INCIDENCE_LATE = "late";
export const ATTENDANCE_INCIDENCE_ABSENT = "absent";
export const ATTENDANCE_INCIDENCE_EARLYLEAVE = "earlyleave";
export const ATTENDANCE_INCIDENCE_MISSINGPUNCH = "missingpunch";
export const ATTENDANCE_INCIDENCE_EXCESSBREAK = "excessbreak";
export const ATTENDANCE_INCIDENCE_PERMISSION = "permission";
export const ATTENDANCE_INCIDENCE_VACATION = "vacation";
export const ATTENDANCE_INCIDENCE_DISABILITY = "disability";
export const ATTENDANCE_INCIDENCE_JUSTIFIEDABSENCE = "justifiedabsence";
export const ATTENDANCE_INCIDENCE_UNJUSTIFIEDABSENCE = "unjustifiedabsence";

export const ATTENDANCE_INCIDENCE_TYPES = [
  ATTENDANCE_INCIDENCE_ONTIME,
  ATTENDANCE_INCIDENCE_LATE,
  ATTENDANCE_INCIDENCE_ABSENT,
  ATTENDANCE_INCIDENCE_EARLYLEAVE,
  ATTENDANCE_INCIDENCE_MISSINGPUNCH,
  ATTENDANCE_INCIDENCE_EXCESSBREAK,
  ATTENDANCE_INCIDENCE_PERMISSION,
  ATTENDANCE_INCIDENCE_VACATION,
  ATTENDANCE_INCIDENCE_DISABILITY,
  ATTENDANCE_INCIDENCE_JUSTIFIEDABSENCE,
  ATTENDANCE_INCIDENCE_UNJUSTIFIEDABSENCE,
] as const;

export const ATTENDANCE_INCIDENCE_MANUAL_TYPES = [
  ATTENDANCE_INCIDENCE_PERMISSION,
  ATTENDANCE_INCIDENCE_VACATION,
  ATTENDANCE_INCIDENCE_DISABILITY,
  ATTENDANCE_INCIDENCE_JUSTIFIEDABSENCE,
  ATTENDANCE_INCIDENCE_UNJUSTIFIEDABSENCE,
] as const;

export const ATTENDANCE_INCIDENCE_JUSTIFIABLE_TYPES = [
  ATTENDANCE_INCIDENCE_LATE,
  ATTENDANCE_INCIDENCE_EARLYLEAVE,
  ATTENDANCE_INCIDENCE_MISSINGPUNCH,
  ATTENDANCE_INCIDENCE_UNJUSTIFIEDABSENCE,
] as const;

export const ATTENDANCE_INCIDENCE_ORIGIN_AUTO = "auto";
export const ATTENDANCE_INCIDENCE_ORIGIN_MANUAL = "manual";

export const ATTENDANCE_INCIDENCE_LABEL_KEYS: Record<string, string> = {
  [ATTENDANCE_INCIDENCE_ONTIME]: "onTime",
  [ATTENDANCE_INCIDENCE_LATE]: "late",
  [ATTENDANCE_INCIDENCE_ABSENT]: "absent",
  [ATTENDANCE_INCIDENCE_EARLYLEAVE]: "earlyLeave",
  [ATTENDANCE_INCIDENCE_MISSINGPUNCH]: "missingPunch",
  [ATTENDANCE_INCIDENCE_EXCESSBREAK]: "excessBreak",
  [ATTENDANCE_INCIDENCE_PERMISSION]: "permission",
  [ATTENDANCE_INCIDENCE_VACATION]: "vacation",
  [ATTENDANCE_INCIDENCE_DISABILITY]: "disability",
  [ATTENDANCE_INCIDENCE_JUSTIFIEDABSENCE]: "justifiedAbsence",
  [ATTENDANCE_INCIDENCE_UNJUSTIFIEDABSENCE]: "unjustifiedAbsence",
};

export const ATTENDANCE_INCIDENCE_COLORS: Record<string, string> = {
  [ATTENDANCE_INCIDENCE_ONTIME]: "#2e7d32",
  [ATTENDANCE_INCIDENCE_LATE]: "#f9a825",
  [ATTENDANCE_INCIDENCE_ABSENT]: "#c62828",
  [ATTENDANCE_INCIDENCE_EARLYLEAVE]: "#ef6c00",
  [ATTENDANCE_INCIDENCE_MISSINGPUNCH]: "#757575",
  [ATTENDANCE_INCIDENCE_EXCESSBREAK]: "#6a1b9a",
  [ATTENDANCE_INCIDENCE_PERMISSION]: "#1565c0",
  [ATTENDANCE_INCIDENCE_VACATION]: "#00897b",
  [ATTENDANCE_INCIDENCE_DISABILITY]: "#5e35b1",
  [ATTENDANCE_INCIDENCE_JUSTIFIEDABSENCE]: "#0097a7",
  [ATTENDANCE_INCIDENCE_UNJUSTIFIEDABSENCE]: "#b71c1c",
};

export const ATTENDANCE_CALENDAR_TYPEDOC = "attendance";

export const ATTENDANCE_IMPORT_ROW_OK = "ok";
export const ATTENDANCE_IMPORT_ROW_DUPLICATE = "duplicate";
export const ATTENDANCE_IMPORT_ROW_ERROR = "error";
export const ATTENDANCE_IMPORT_ROW_UNMATCHED = "unmatched";

export const ATTENDANCE_REQUEST_VACATION = "vacation";
export const ATTENDANCE_REQUEST_PERMISSION = "permission";
export const ATTENDANCE_REQUEST_DISABILITY = "disability";
export const ATTENDANCE_REQUEST_OVERTIME = "overtime";
export const ATTENDANCE_REQUEST_JUSTIFY = "justify_absence";
export const ATTENDANCE_REQUEST_CORRECTION = "correction";

export const ATTENDANCE_REQUEST_TYPES = [
  ATTENDANCE_REQUEST_VACATION,
  ATTENDANCE_REQUEST_PERMISSION,
  ATTENDANCE_REQUEST_DISABILITY,
  ATTENDANCE_REQUEST_OVERTIME,
  ATTENDANCE_REQUEST_JUSTIFY,
  ATTENDANCE_REQUEST_CORRECTION,
] as const;

export const ATTENDANCE_REQUEST_TYPES_WITH_INCIDENCE = [
  ATTENDANCE_REQUEST_VACATION,
  ATTENDANCE_REQUEST_PERMISSION,
  ATTENDANCE_REQUEST_DISABILITY,
] as const;

export const ATTENDANCE_REQUEST_TYPE_INCIDENCE: Record<string, string> = {
  [ATTENDANCE_REQUEST_VACATION]: ATTENDANCE_INCIDENCE_VACATION,
  [ATTENDANCE_REQUEST_PERMISSION]: ATTENDANCE_INCIDENCE_PERMISSION,
  [ATTENDANCE_REQUEST_DISABILITY]: ATTENDANCE_INCIDENCE_DISABILITY,
};

export const ATTENDANCE_REQUEST_LABEL_KEYS: Record<string, string> = {
  [ATTENDANCE_REQUEST_VACATION]: "vacation",
  [ATTENDANCE_REQUEST_PERMISSION]: "permission",
  [ATTENDANCE_REQUEST_DISABILITY]: "disability",
  [ATTENDANCE_REQUEST_OVERTIME]: "overtimeRequest",
  [ATTENDANCE_REQUEST_JUSTIFY]: "justification",
  [ATTENDANCE_REQUEST_CORRECTION]: "correctionRequest",
};

export const ATTENDANCE_REQUEST_PENDING = "pending";
export const ATTENDANCE_REQUEST_APPROVED = "approved";
export const ATTENDANCE_REQUEST_REJECTED = "rejected";
export const ATTENDANCE_REQUEST_CANCELLED = "cancelled";

export const ATTENDANCE_REQUEST_STATUSES = [
  ATTENDANCE_REQUEST_PENDING,
  ATTENDANCE_REQUEST_APPROVED,
  ATTENDANCE_REQUEST_REJECTED,
  ATTENDANCE_REQUEST_CANCELLED,
] as const;

export const ATTENDANCE_REQUEST_STATUS_LABEL_KEYS: Record<string, string> = {
  [ATTENDANCE_REQUEST_PENDING]: "requestPending",
  [ATTENDANCE_REQUEST_APPROVED]: "approvedFem",
  [ATTENDANCE_REQUEST_REJECTED]: "requestRejected",
  [ATTENDANCE_REQUEST_CANCELLED]: "cancelledFem",
};

export const ATTENDANCE_CALENDAR_DAY_HOLIDAY = "holiday";
export const ATTENDANCE_CALENDAR_DAY_NONWORKING = "nonworking";
export const ATTENDANCE_CALENDAR_DAY_CLOSURE = "closure";
export const ATTENDANCE_CALENDAR_DAY_EXTRAREST = "extrarest";

export const ATTENDANCE_CALENDAR_DAY_TYPES = [
  ATTENDANCE_CALENDAR_DAY_HOLIDAY,
  ATTENDANCE_CALENDAR_DAY_NONWORKING,
  ATTENDANCE_CALENDAR_DAY_CLOSURE,
  ATTENDANCE_CALENDAR_DAY_EXTRAREST,
] as const;

export const ATTENDANCE_CALENDAR_DAY_LABEL_KEYS: Record<string, string> = {
  [ATTENDANCE_CALENDAR_DAY_HOLIDAY]: "holiday",
  [ATTENDANCE_CALENDAR_DAY_NONWORKING]: "nonworkingDay",
  [ATTENDANCE_CALENDAR_DAY_CLOSURE]: "specialClosure",
  [ATTENDANCE_CALENDAR_DAY_EXTRAREST]: "extraRestDay",
};

export const ACCOUNT_TYPE_ASSET = "asset";
export const ACCOUNT_TYPE_LIABILITY = "liability";
export const ACCOUNT_TYPE_EQUITY = "equity";
export const ACCOUNT_TYPE_REVENUE = "revenue";
export const ACCOUNT_TYPE_COST = "cost";
export const ACCOUNT_TYPE_EXPENSE = "expense";
export const ACCOUNT_TYPE_MEMO = "memo";

export const ACCOUNT_TYPE_OPTIONS: { value: string; labelKey: string }[] = [
  { value: ACCOUNT_TYPE_ASSET, labelKey: "accountTypeAsset" },
  { value: ACCOUNT_TYPE_LIABILITY, labelKey: "accountTypeLiability" },
  { value: ACCOUNT_TYPE_EQUITY, labelKey: "accountTypeEquity" },
  { value: ACCOUNT_TYPE_REVENUE, labelKey: "income" },
  { value: ACCOUNT_TYPE_COST, labelKey: "cost" },
  { value: ACCOUNT_TYPE_EXPENSE, labelKey: "expenseDoc" },
  { value: ACCOUNT_TYPE_MEMO, labelKey: "accountTypeMemo" },
];

export const ACCOUNT_TYPE_LABEL_KEYS: Record<string, string> =
  ACCOUNT_TYPE_OPTIONS.reduce(
    (acc, opt) => {
      acc[opt.value] = opt.labelKey;
      return acc;
    },
    {} as Record<string, string>,
  );

export const ACCOUNT_NATURE_DEBIT = "debit";
export const ACCOUNT_NATURE_CREDIT = "credit";

export const ACCOUNT_NATURE_OPTIONS: { value: string; labelKey: string }[] = [
  { value: ACCOUNT_NATURE_DEBIT, labelKey: "accountNatureDebit" },
  { value: ACCOUNT_NATURE_CREDIT, labelKey: "accountNatureCredit" },
];

export const ACCOUNT_NATURE_LABEL_KEYS: Record<string, string> =
  ACCOUNT_NATURE_OPTIONS.reduce(
    (acc, opt) => {
      acc[opt.value] = opt.labelKey;
      return acc;
    },
    {} as Record<string, string>,
  );

export const ACCOUNTINGMENU_IDMM = 7;
export const ACCOUNTINGMENU_IDMM2 = 26; // Catalogo de Cuentas (+ perfiles y config)
export const ACCOUNTINGENTRIESMENU_IDMM2 = 28; // Polizas (+ polizas recurrentes)
export const ACCOUNTINGREPORTSMENU_IDMM2 = 29; // Reportes: balanza, ER, BG, libros
export const ACCOUNTINGCLOSINGMENU_IDMM2 = 33; // Cierre: saldos iniciales, cierre, revaluacion

// Clasificacion de cuentas para el Estado de Resultados (accounting_accounts.stmtgroup_acc).
// Independiente de la numeracion del catalogo: cada empresa marca sus cuentas.
export const STMT_GROUP_REVENUE = "revenue";
export const STMT_GROUP_COST_OF_SALES = "cost_of_sales";
export const STMT_GROUP_OPERATING_EXPENSE = "operating_expense";
export const STMT_GROUP_OTHER_INCOME = "other_income";
export const STMT_GROUP_OTHER_EXPENSE = "other_expense";
export const STMT_GROUP_FINANCIAL_INCOME = "financial_income";
export const STMT_GROUP_FINANCIAL_EXPENSE = "financial_expense";
export const STMT_GROUP_INCOME_TAX = "income_tax";

// Orden = orden de aparicion en el reporte.
export const STMT_GROUP_OPTIONS: {
  value: string;
  labelKey: string;
  order: number;
}[] = [
  { value: "", labelKey: "unclassified", order: 0 },
  { value: STMT_GROUP_REVENUE, labelKey: "statementGroupRevenue", order: 1 },
  { value: STMT_GROUP_COST_OF_SALES, labelKey: "statementGroupCost", order: 2 },
  {
    value: STMT_GROUP_OPERATING_EXPENSE,
    labelKey: "statementGroupOpex",
    order: 3,
  },
  {
    value: STMT_GROUP_OTHER_INCOME,
    labelKey: "statementGroupOtherIncome",
    order: 4,
  },
  {
    value: STMT_GROUP_OTHER_EXPENSE,
    labelKey: "statementGroupOtherExpense",
    order: 5,
  },
  {
    value: STMT_GROUP_FINANCIAL_INCOME,
    labelKey: "statementGroupFinIncome",
    order: 6,
  },
  {
    value: STMT_GROUP_FINANCIAL_EXPENSE,
    labelKey: "statementGroupFinExpense",
    order: 7,
  },
  {
    value: STMT_GROUP_INCOME_TAX,
    labelKey: "statementGroupIncomeTax",
    order: 8,
  },
];

export const STMT_GROUP_LABEL_KEYS: Record<string, string> =
  STMT_GROUP_OPTIONS.reduce(
    (acc, opt) => {
      acc[opt.value] = opt.labelKey;
      return acc;
    },
    {} as Record<string, string>,
  );

// ---- Polizas contables ----
export const ACCOUNTING_ENTRY_TYPE_OPTIONS: {
  value: string;
  labelKey: string;
}[] = [
  { value: "diario", labelKey: "entryTypeDiario" },
  { value: "ingresos", labelKey: "entryTypeIngresos" },
  { value: "egresos", labelKey: "entryTypeEgresos" },
];

export const ACCOUNTING_ENTRY_TYPE_LABEL_KEYS: Record<string, string> =
  ACCOUNTING_ENTRY_TYPE_OPTIONS.reduce(
    (acc, opt) => {
      acc[opt.value] = opt.labelKey;
      return acc;
    },
    {} as Record<string, string>,
  );

export const ACCOUNTING_ENTRY_STATUS_DRAFT = 0;
export const ACCOUNTING_ENTRY_STATUS_POSTED = 1;
export const ACCOUNTING_ENTRY_STATUS_CANCELLED = -2;

export const ACCOUNTING_ENTRY_STATUS_LABEL_KEYS: Record<number, string> = {
  [ACCOUNTING_ENTRY_STATUS_DRAFT]: "draft",
  [ACCOUNTING_ENTRY_STATUS_POSTED]: "entryStatusPosted",
  [ACCOUNTING_ENTRY_STATUS_CANCELLED]: "cancelledFem",
};

export const ACCOUNTPROFILE_TYPE_PRODUCT = "product";
export const ACCOUNTPROFILE_TYPE_EXPENSE = "expense";

export const ACCOUNTPROFILE_TYPE_OPTIONS: {
  value: string;
  labelKey: string;
}[] = [
  { value: ACCOUNTPROFILE_TYPE_PRODUCT, labelKey: "productOrService" },
  { value: ACCOUNTPROFILE_TYPE_EXPENSE, labelKey: "expenseDoc" },
];

export const ACCOUNTPROFILE_TYPE_LABEL_KEYS: Record<string, string> =
  ACCOUNTPROFILE_TYPE_OPTIONS.reduce(
    (acc, opt) => {
      acc[opt.value] = opt.labelKey;
      return acc;
    },
    {} as Record<string, string>,
  );

export const PROFILE_ACCOUNTTYPE_SALES_REVENUE = "sales_revenue";
export const PROFILE_ACCOUNTTYPE_INVENTORY_ASSET = "inventory_asset";
export const PROFILE_ACCOUNTTYPE_COST_OF_SALES = "cost_of_sales";
export const PROFILE_ACCOUNTTYPE_SALES_RETURN = "sales_return";
export const PROFILE_ACCOUNTTYPE_SALES_DISCOUNT = "sales_discount";
export const PROFILE_ACCOUNTTYPE_INVENTORY_GAIN = "inventory_gain";
export const PROFILE_ACCOUNTTYPE_INVENTORY_LOSS = "inventory_loss";
export const PROFILE_ACCOUNTTYPE_PURCHASE_EXPENSE = "purchase_expense";
export const PROFILE_ACCOUNTTYPE_OTHER_INCOME = "other_income";

export const PROFILE_ACCOUNTTYPE_LABEL_KEYS: Record<string, string> = {
  [PROFILE_ACCOUNTTYPE_SALES_REVENUE]: "salesRevenue",
  [PROFILE_ACCOUNTTYPE_INVENTORY_ASSET]: "inventory",
  [PROFILE_ACCOUNTTYPE_COST_OF_SALES]: "statementGroupCost",
  [PROFILE_ACCOUNTTYPE_SALES_RETURN]: "salesReturns",
  [PROFILE_ACCOUNTTYPE_SALES_DISCOUNT]: "salesDiscounts",
  [PROFILE_ACCOUNTTYPE_INVENTORY_GAIN]: "inventoryAdjustmentGain",
  [PROFILE_ACCOUNTTYPE_INVENTORY_LOSS]: "inventoryAdjustmentLoss",
  [PROFILE_ACCOUNTTYPE_PURCHASE_EXPENSE]: "expenseAccount",
  [PROFILE_ACCOUNTTYPE_OTHER_INCOME]: "statementGroupOtherIncome",
};

export const PROFILE_ACCOUNTTYPES_BY_PROFILETYPE: Record<string, string[]> = {
  [ACCOUNTPROFILE_TYPE_PRODUCT]: [
    PROFILE_ACCOUNTTYPE_SALES_REVENUE,
    PROFILE_ACCOUNTTYPE_INVENTORY_ASSET,
    PROFILE_ACCOUNTTYPE_COST_OF_SALES,
    PROFILE_ACCOUNTTYPE_SALES_RETURN,
    PROFILE_ACCOUNTTYPE_SALES_DISCOUNT,
    PROFILE_ACCOUNTTYPE_INVENTORY_GAIN,
    PROFILE_ACCOUNTTYPE_INVENTORY_LOSS,
    PROFILE_ACCOUNTTYPE_OTHER_INCOME,
  ],
  [ACCOUNTPROFILE_TYPE_EXPENSE]: [PROFILE_ACCOUNTTYPE_PURCHASE_EXPENSE],
};

// -------------- Contabilidad: Configuración Contable (asignaciones reales) --------------
// accounting_entity_accounts es la fuente REAL de configuración contable
// (a diferencia de accounting_profiles, que son solo plantillas). Fase 3
// únicamente usa entitytype "company" para la configuración general de cada
// idcmp; la arquitectura queda lista para agregar más entitytype después
// (product, party_customer, party_supplier, bank_account, expense_category,
// warehouse, tax...) sin cambiar la tabla.

export const ACCOUNTING_ENTITYTYPE_COMPANY = "company";

export const GENERAL_ACCOUNTTYPE_CUSTOMERS_RECEIVABLE = "customers_receivable";
export const GENERAL_ACCOUNTTYPE_SUPPLIERS_PAYABLE = "suppliers_payable";
export const GENERAL_ACCOUNTTYPE_CUSTOMER_ADVANCES = "customer_advances";
export const GENERAL_ACCOUNTTYPE_SUPPLIER_ADVANCES = "supplier_advances";
export const GENERAL_ACCOUNTTYPE_EXCHANGE_GAIN = "exchange_gain";
export const GENERAL_ACCOUNTTYPE_EXCHANGE_LOSS = "exchange_loss";
// Cuentas por defecto para la contabilizacion automatica (Fase 5) cuando el
// producto / categoria no tiene una cuenta propia asignada.
export const GENERAL_ACCOUNTTYPE_SALES_REVENUE = "sales_revenue";
export const GENERAL_ACCOUNTTYPE_SALES_DISCOUNT = "sales_discount";
export const GENERAL_ACCOUNTTYPE_SALES_RETURN = "sales_return";
export const GENERAL_ACCOUNTTYPE_PURCHASE_EXPENSE = "purchase_expense";
export const GENERAL_ACCOUNTTYPE_INVENTORY_ASSET = "inventory_asset";
export const GENERAL_ACCOUNTTYPE_COST_OF_SALES = "cost_of_sales";
export const GENERAL_ACCOUNTTYPE_BANK_DEFAULT = "bank_default";
export const GENERAL_ACCOUNTTYPE_ROUNDING = "rounding";
// Resultados de ejercicios anteriores: destino del resultado en el cierre anual.
export const GENERAL_ACCOUNTTYPE_RETAINED_EARNINGS = "retained_earnings";

// vat_output/vat_input NO viven aquí: los impuestos ahora se configuran de
// forma dinámica a partir del catálogo `taxes` (ver sección Impuestos).

export const GENERAL_ACCOUNTTYPE_OPTIONS: {
  value: string;
  labelKey: string;
}[] = [
  {
    value: GENERAL_ACCOUNTTYPE_CUSTOMERS_RECEIVABLE,
    labelKey: "customersReceivable",
  },
  {
    value: GENERAL_ACCOUNTTYPE_SUPPLIERS_PAYABLE,
    labelKey: "suppliersPayable",
  },
  {
    value: GENERAL_ACCOUNTTYPE_CUSTOMER_ADVANCES,
    labelKey: "customerAdvances",
  },
  {
    value: GENERAL_ACCOUNTTYPE_SUPPLIER_ADVANCES,
    labelKey: "supplierAdvances",
  },
  { value: GENERAL_ACCOUNTTYPE_EXCHANGE_GAIN, labelKey: "exchangeGain" },
  { value: GENERAL_ACCOUNTTYPE_EXCHANGE_LOSS, labelKey: "exchangeLoss" },
  {
    value: GENERAL_ACCOUNTTYPE_SALES_REVENUE,
    labelKey: "salesDefaultAccount",
  },
  {
    value: GENERAL_ACCOUNTTYPE_SALES_DISCOUNT,
    labelKey: "salesDiscountDefaultAccount",
  },
  {
    value: GENERAL_ACCOUNTTYPE_SALES_RETURN,
    labelKey: "salesReturnDefaultAccount",
  },
  {
    value: GENERAL_ACCOUNTTYPE_PURCHASE_EXPENSE,
    labelKey: "expenseDefaultAccount",
  },
  {
    value: GENERAL_ACCOUNTTYPE_INVENTORY_ASSET,
    labelKey: "inventoryDefaultAccount",
  },
  {
    value: GENERAL_ACCOUNTTYPE_COST_OF_SALES,
    labelKey: "costOfSalesDefaultAccount",
  },
  { value: GENERAL_ACCOUNTTYPE_BANK_DEFAULT, labelKey: "bankDefaultAccount" },
  { value: GENERAL_ACCOUNTTYPE_ROUNDING, labelKey: "roundingAdjustment" },
  {
    value: GENERAL_ACCOUNTTYPE_RETAINED_EARNINGS,
    labelKey: "retainedEarnings",
  },
];

export const GENERAL_ACCOUNTTYPE_LABEL_KEYS: Record<string, string> =
  GENERAL_ACCOUNTTYPE_OPTIONS.reduce(
    (acc, opt) => {
      acc[opt.value] = opt.labelKey;
      return acc;
    },
    {} as Record<string, string>,
  );

// -------------- Contabilidad: Configuración Contable → Impuestos --------------
// entitytype "tax" + idtarget = taxes.idtax. Cada impuesto aplica a una
// empresa (taxes.idcmp_tax) o a todas (0), y cada idcmp asigna sus
// propias cuentas por impuesto en accounting_entity_accounts.
//
// clas_tax ("tax" | "ret") SÍ se usa en todo el proyecto para distinguir
// impuesto trasladable vs. retención (ver ordersPrc.ts / toolBox.tsx).
// side_tax existe en la tabla `taxes` pero NINGÚN cálculo real del proyecto
// lo usa como interruptor de comportamiento — por eso no se usa aquí para
// decidir qué campos mostrar; se usa únicamente clas_tax.

export const ACCOUNTING_ENTITYTYPE_TAX = "tax";

export const TAX_CLAS_TAX = "tax";
export const TAX_CLAS_RETENTION = "ret";

export const TAX_CLAS_LABEL_KEYS: Record<string, string> = {
  [TAX_CLAS_TAX]: "taxClasTax",
  [TAX_CLAS_RETENTION]: "taxClasRetention",
};

export const TAX_SAT_CODES: { code: string; name: string }[] = [
  { code: "001", name: "ISR" },
  { code: "002", name: "IVA" },
  { code: "003", name: "IEPS" },
];

export const TAX_ACCOUNTTYPE_OUTPUT = "tax_output";
export const TAX_ACCOUNTTYPE_INPUT = "tax_input";
export const TAX_ACCOUNTTYPE_WITHHOLDING_RECEIVABLE = "withholding_receivable";
export const TAX_ACCOUNTTYPE_WITHHOLDING_PAYABLE = "withholding_payable";

export const TAX_PENDING_SUFFIX = "_pending";
export const TAX_ACCOUNTTYPE_OUTPUT_PENDING = `${TAX_ACCOUNTTYPE_OUTPUT}${TAX_PENDING_SUFFIX}`;
export const TAX_ACCOUNTTYPE_INPUT_PENDING = `${TAX_ACCOUNTTYPE_INPUT}${TAX_PENDING_SUFFIX}`;
export const TAX_ACCOUNTTYPE_WITHHOLDING_RECEIVABLE_PENDING = `${TAX_ACCOUNTTYPE_WITHHOLDING_RECEIVABLE}${TAX_PENDING_SUFFIX}`;
export const TAX_ACCOUNTTYPE_WITHHOLDING_PAYABLE_PENDING = `${TAX_ACCOUNTTYPE_WITHHOLDING_PAYABLE}${TAX_PENDING_SUFFIX}`;

export const TAX_ACCOUNTTYPE_LABEL_KEYS: Record<string, string> = {
  [TAX_ACCOUNTTYPE_OUTPUT_PENDING]: "taxOutputPendingAccount",
  [TAX_ACCOUNTTYPE_OUTPUT]: "taxOutputAccount",
  [TAX_ACCOUNTTYPE_INPUT_PENDING]: "taxInputPendingAccount",
  [TAX_ACCOUNTTYPE_INPUT]: "taxInputAccount",
  [TAX_ACCOUNTTYPE_WITHHOLDING_RECEIVABLE_PENDING]:
    "withholdingReceivablePendingAccount",
  [TAX_ACCOUNTTYPE_WITHHOLDING_RECEIVABLE]: "withholdingReceivableAccount",
  [TAX_ACCOUNTTYPE_WITHHOLDING_PAYABLE_PENDING]:
    "withholdingPayablePendingAccount",
  [TAX_ACCOUNTTYPE_WITHHOLDING_PAYABLE]: "withholdingPayableAccount",
};

// Qué conceptos de cuenta mostrar según clas_tax del impuesto. Ninguno es
// obligatorio: un impuesto puede quedar sin ninguna cuenta configurada.
export const TAX_ACCOUNTTYPES_BY_CLAS: Record<string, string[]> = {
  [TAX_CLAS_RETENTION]: [
    TAX_ACCOUNTTYPE_WITHHOLDING_RECEIVABLE_PENDING,
    TAX_ACCOUNTTYPE_WITHHOLDING_RECEIVABLE,
    TAX_ACCOUNTTYPE_WITHHOLDING_PAYABLE_PENDING,
    TAX_ACCOUNTTYPE_WITHHOLDING_PAYABLE,
  ],
};

export const TAX_ACCOUNTTYPES_DEFAULT: string[] = [
  TAX_ACCOUNTTYPE_OUTPUT_PENDING,
  TAX_ACCOUNTTYPE_OUTPUT,
  TAX_ACCOUNTTYPE_INPUT_PENDING,
  TAX_ACCOUNTTYPE_INPUT,
];

export const TAX_RATE_SEPARATOR = "@";

export const normalizeTaxRate = (rate: number | string): string =>
  String(Math.round(Number(rate) * 10000) / 10000);

export const taxRateAccountType = (accounttype: string, rate: string): string =>
  `${accounttype}${TAX_RATE_SEPARATOR}${rate}`;

// -------------- Contabilidad: Configuración Contable → Productos --------------
// entitytype "product" + idtarget = products.idprod. Reutiliza el mismo
// vocabulario de accounttype que accounting_profiles tipo "product"
// (PROFILE_ACCOUNTTYPE_* / PROFILE_ACCOUNTTYPES_BY_PROFILETYPE) — un perfil
// es solo una plantilla de estos mismos conceptos, no un vocabulario aparte.

export const ACCOUNTING_ENTITYTYPE_PRODUCT = "product";

// Todos los conceptos aplican a un producto inventariable (mismo set que un
// perfil tipo "product"). Un producto no inventariable (servicio) solo
// necesita, como máximo, ingresos y costo de ventas — no se le exige
// inventario ni ajustes. Basado en `inventorytracked_prod`, el único campo
// que products ya usa con lógica real de negocio para esta distinción.
export const PRODUCT_ACCOUNTTYPES_INVENTORIED: string[] =
  PROFILE_ACCOUNTTYPES_BY_PROFILETYPE[ACCOUNTPROFILE_TYPE_PRODUCT];

export const PRODUCT_ACCOUNTTYPES_SERVICE: string[] = [
  PROFILE_ACCOUNTTYPE_SALES_REVENUE,
  PROFILE_ACCOUNTTYPE_COST_OF_SALES,
  PROFILE_ACCOUNTTYPE_OTHER_INCOME,
];

// -------------- Contabilidad: Configuración Contable → Parties --------------

export const ACCOUNTING_ENTITYTYPE_PARTY = "party";

export const PARTY_ACCOUNTTYPES_CUSTOMER: string[] = [
  GENERAL_ACCOUNTTYPE_CUSTOMERS_RECEIVABLE,
  GENERAL_ACCOUNTTYPE_CUSTOMER_ADVANCES,
];

export const PARTY_ACCOUNTTYPES_SUPPLIER: string[] = [
  GENERAL_ACCOUNTTYPE_SUPPLIERS_PAYABLE,
  GENERAL_ACCOUNTTYPE_SUPPLIER_ADVANCES,
];

// -------------- Contabilidad: Configuración Contable → Cuentas Bancarias --------------
// entitytype "bank_account" + idtarget = accounts.idacc (la cuenta
// bancaria/financiera de Tesorería, NO accounting_accounts). Cubre banco,
// efectivo y pasarela por igual — el tipo operativo ya vive en
// accounts.type_acc, no hace falta un entitytype distinto solo por eso.

export const ACCOUNTING_ENTITYTYPE_BANK_ACCOUNT = "bank_account";

export const BANKACCOUNT_ACCOUNTTYPE_CASH_ACCOUNT = "cash_account";

export const CUSTOMERSMENU_IDMM = 4;
export const CUSTOMERSMENU_IDMM2 = 8;

export const WAPP_NEUTRAL_COLOR = "#6c757d";
export const WAPP_OPEN_WINDOW_COLOR = "#25d366";

export const WAPP_GROUPERS_PREFS_TABLE = "wapp_groupers";
export const WAPP_AUDIENCE_MAX = 2000;

export const WAPP_LEGACY_PARTY_FIELDS: WappLegacyPartyFieldType[] = [
  "partyzone",
  "partyclas",
  "partysubclas",
  "partystatusinbox",
  "partyorigin",
  "partytype",
  "partyagentname",
];

export const WAPP_WINDOW_MS = 24 * 60 * 60 * 1000;
export const WAPP_WINDOW_WARN_MS = 2 * 60 * 60 * 1000;

export const WAPP_MAX_FILE_MB = 25;

export const MAX_UPLOAD_MB = 95;

export const WAPP_MESSAGE_STATUS_RANK = ["sent", "delivered", "read"];

export const WAPP_ATTACHABLE_TYPES = [
  "image",
  "video",
  "audio",
  "document",
] as const;

export const WAPP_ATTACH_META: Record<
  string,
  { accept: string; color: string }
> = {
  image: { accept: "image/*", color: "#bf59cf" },
  video: { accept: "video/*", color: "#d3396d" },
  audio: { accept: "audio/*", color: "#f2a13b" },
  document: { accept: "*/*", color: "#7f66ff" },
};

export const WAPP_MEDIA_LIMITS_MB: Record<string, Record<string, number>> = {
  whatsapp: { image: 5, video: 16, audio: 16, document: 100 },
  instagram: { image: 8, video: 25, audio: 25, document: 25 },
  messenger: { image: 25, video: 25, audio: 25, document: 25 },
};

export const WAPP_UNSUPPORTED_LABEL_KEYS: Record<string, string> = {
  poll_creation: "poll",
};

export const WAPP_GROUP_SUBJECT_MAX = 128;
export const WAPP_GROUP_DESCRIPTION_MAX = 2048;
export const WAPP_GROUP_MEMBERS_MAX = 8;

export const WAPP_SCHEDULED_STATUS_META: Record<
  ChannelScheduledStatusType,
  { labelKey: string; color: string }
> = {
  pending: { labelKey: "pending", color: "#f0ad4e" },
  sending: { labelKey: "pending", color: "#f0ad4e" },
  sent: { labelKey: "messageSent", color: "#198754" },
  failed: { labelKey: "failed", color: "#dc3545" },
};

export const WAPP_SCHEDULED_OVERDUE_MS = 5 * 60 * 1000;
export const WAPP_SCHEDULED_OVERDUE_META = {
  labelKey: "delayed",
  color: "#e8590c",
};

export const WAPP_TEMPLATE_LANGUAGES = ["es_MX", "es", "en_US", "en", "pt_BR"];

export const WAPP_TEMPLATE_CATEGORY_KEYS: Record<string, string> = {
  utility: "templateCategoryUtility",
  marketing: "marketing",
  authentication: "templateCategoryAuthentication",
};

export const WAPP_TEMPLATE_CATEGORIES = Object.keys(
  WAPP_TEMPLATE_CATEGORY_KEYS,
);

export const WAPP_TEMPLATE_NAME_MAX = 120;
export const WAPP_TEMPLATE_BODY_MAX = 1024;
export const WAPP_TEMPLATE_HEADER_MAX = 60;
export const WAPP_TEMPLATE_FOOTER_MAX = 60;
export const WAPP_TEMPLATE_BUTTON_MAX = 25;
export const WAPP_TEMPLATE_BUTTONS_MAX = 3;

export const WAPP_TEMPLATE_STATUS_META: Record<
  string,
  { color: string; rank: number; labelKey: string }
> = {
  REJECTED: { color: "#d9534f", rank: 0, labelKey: "templateStatusRejected" },
  PENDING: { color: "#fd7e14", rank: 1, labelKey: "inReview" },
  IN_APPEAL: { color: "#fd7e14", rank: 1, labelKey: "templateStatusInAppeal" },
  PAUSED: {
    color: WAPP_NEUTRAL_COLOR,
    rank: 2,
    labelKey: "paused",
  },
  DISABLED: {
    color: WAPP_NEUTRAL_COLOR,
    rank: 2,
    labelKey: "templateStatusDisabled",
  },
  PENDING_DELETION: {
    color: WAPP_NEUTRAL_COLOR,
    rank: 2,
    labelKey: "templateStatusPendingDeletion",
  },
  APPROVED: { color: "#198754", rank: 3, labelKey: "approvedFem" },
};

export const WAPP_TEMPLATE_STATUS_GROUPS: Record<
  string,
  { labelKey: string; statuses: string[] }
> = {
  approved: { labelKey: "botApproved", statuses: ["APPROVED"] },
  review: {
    labelKey: "inReview",
    statuses: ["PENDING", "IN_APPEAL"],
  },
  rejected: { labelKey: "templateGroupRejected", statuses: ["REJECTED"] },
  off: {
    labelKey: "templateGroupOff",
    statuses: ["PAUSED", "DISABLED", "PENDING_DELETION"],
  },
};

export const BOT_STEPS: BotStepType[] = ["link", "rules", "publish"];

export const BOT_PURPOSES: BotPurposeType[] = [
  "sales",
  "support",
  "hr",
  "other",
];

export const BOT_ACTIONS: BotActionType[] = [
  "quote",
  "create_lead",
  "create_ticket",
  "book_appointment",
  "create_order",
  "reserve_stock",
  "issue_invoice",
  "send_statement",
];

export const BOT_CONTACT_TRUSTS: BotContactTrustType[] = ["verified", "known"];

export const BOT_IMPLEMENTED_ACTIONS: BotActionType[] = [
  "create_lead",
  "create_ticket",
  "quote",
  "create_order",
  "send_statement",
  "issue_invoice",
];

export const BOT_MODE_LABEL_KEYS: Record<BotModeType, string> = {
  draft: "draft",
  shadow: "botModeShadow",
  autonomous: "botModeAutonomous",
};

export const BOT_STEP_LABEL_KEYS: Record<BotStepType, string> = {
  link: "botStepKnowledge",
  rules: "rules",
  publish: "publish",
};

export const BOT_PURPOSE_LABEL_KEYS: Record<BotPurposeType, string> = {
  sales: "sales",
  support: "customerSupport",
  hr: "humanResources",
  other: "other",
};

export const BOT_PURPOSE_HINT_KEYS: Record<BotPurposeType, string> = {
  sales: "botPurposeSalesHint",
  support: "botPurposeSupportHint",
  hr: "botPurposeHrHint",
  other: "botPurposeOtherHint",
};

export const BOT_SOURCE_LABEL_KEYS: Record<BotKnowledgeSourceType, string> = {
  manual: "botSourceManual",
  conversation_mining: "botSourceMining",
  sandbox_correction: "botSourceSandbox",
  shadow_correction: "botSourceShadow",
  document: "botSourceDocument",
  apes_admin: "botSourceApesAdmin",
};

export const BOT_SEVERITY_LABEL_KEYS: Record<BotConflictSeverityType, string> =
  {
    critical: "critical",
    high: "high",
    medium: "medium",
    low: "low",
  };

export const BOT_CONFLICT_TYPE_LABEL_KEYS: Record<BotConflictKindType, string> =
  {
    data_mismatch: "botConflictDataMismatch",
    missing_entity: "botConflictMissingEntity",
    internal_contradiction: "botConflictContradiction",
    stale_content: "botConflictStale",
    ambiguity: "botConflictAmbiguity",
    coverage_gap: "botConflictCoverageGap",
  };

export const BOT_PROCESS_LABEL_KEYS: Record<
  BotDocumentType["process"],
  string
> = {
  pending: "queued",
  processing: "botReading",
  ready: "ready",
  failed: "failed",
};

export const BOT_VERTICAL_LABEL_KEYS: Record<string, string> = {
  retail: "botVerticalRetail",
  wholesale: "botVerticalWholesale",
  services: "botVerticalServices",
  realestate: "botVerticalRealEstate",
};

export const BOT_ACTION_LABEL_KEYS: Record<BotActionType, string> = {
  quote: "botActionQuote",
  create_order: "botActionCreateOrder",
  reserve_stock: "botActionReserveStock",
  book_appointment: "botActionBookAppointment",
  send_statement: "botActionSendStatement",
  create_lead: "botActionCreateLead",
  create_ticket: "botActionCreateTicket",
  issue_invoice: "botActionIssueInvoice",
};

export const CHAT_PARTY_TRUST_LABEL_KEYS: Record<BotContactTrustType, string> =
  {
    verified: "chatPartyTrustVerified",
    known: "chatPartyTrustKnown",
    unknown: "unverified",
  };

export const CHAT_PARTY_TRUST_HINT_KEYS: Record<BotContactTrustType, string> = {
  verified: "chatPartyTrustVerifiedHint",
  known: "chatPartyTrustKnownHint",
  unknown: "chatPartyTrustUnknownHint",
};

export const BOT_TRUST_LABEL_KEYS: Record<BotContactTrustType, string> = {
  verified: "botTrustVerified",
  known: "botTrustKnown",
  unknown: "botTrustAny",
};

export const BOT_PAUSE_LABEL_KEYS: Record<string, string> = {
  escalated: "botPausedEscalated",
  human: "botPausedHuman",
  manual: "botPaused",
};

export const BOT_SUGGESTION_KEYS = [
  "botSuggestion1",
  "botSuggestion2",
  "botSuggestion3",
];

export const BOT_DEFAULT_TONE: BotConfigType["tone"] = {
  formality: "tu",
  emojis: "moderado",
  length: "breve",
  greeting: "¡Hola! Gracias por escribirnos 😊",
  farewell: "¡Quedamos al pendiente! Que tengas excelente día.",
  phrases: [],
};

export const BOT_DEFAULT_ESCALATION: BotConfigType["escalation"] = {
  onExplicitRequest: true,
  onUnrecognized: true,
  unrecognizedThreshold: 2,
  onNegativeSentiment: true,
  keywords: ["queja", "reclamo"],
  destination: "",
  scheduleFrom: "09:00",
  scheduleTo: "18:00",
  transferMessage: "Te paso con un asesor, dame un momento.",
  offHoursMessage:
    "Ahora mismo no hay asesores disponibles. Te contactamos en cuanto abramos.",
  resumeAfterHours: 12,
};

export const BOT_DEFAULT_LIMITS: BotConfigType["limits"] = {
  forbiddenTopics: [],
  canDiscount: false,
  discountCap: 0,
  canConfirmStock: false,
  canPromiseDelivery: false,
  onUnknown: "both",
  privacyNotice: false,
  identifyAsBot: true,
  retentionDays: 180,
};

export const BOT_DEFAULT_ACTIONS: BotConfigType["actions"] = {
  enabled: ["quote", "create_lead"],
  maxAmount: 0,
  minTrustForAccountData: "verified",
};

export const BOT_STOCK_MODES: BotStockModeType[] = [
  "off",
  "available",
  "quantity",
];

export const BOT_STOCK_MODE_LABEL_KEYS: Record<BotStockModeType, string> = {
  off: "botStockOff",
  available: "botStockAvailable",
  quantity: "botStockQuantity",
};

export const BOT_DEFAULT_ACCESS: BotAccessType = {
  catalog: { enabled: false, pricelist: 0, stock: "off", families: [] },
  account: { orders: false, balance: false },
};

export const BOT_MODEL_OPTIONS = [
  {
    value: "claude-opus-5-5",
    name: "Claude Opus 5.5",
    labelKey: "botModelMostAccurate",
  },
  {
    value: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    labelKey: "botModelBalanced",
  },
  {
    value: "claude-haiku-4-5",
    name: "Claude Haiku 4.5",
    labelKey: "botModelFastest",
  },
];

export const BOT_TIMEZONE_OPTIONS = [
  "America/Mexico_City",
  "America/Monterrey",
  "America/Cancun",
  "America/Chihuahua",
  "America/Hermosillo",
  "America/Mazatlan",
  "America/Tijuana",
  "America/Bogota",
  "America/Lima",
  "America/Guatemala",
  "America/Santiago",
  "America/Argentina/Buenos_Aires",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/Madrid",
];

export const BOT_VERTICAL_PRESETS: Record<string, Partial<BotConfigType>> = {
  retail: {
    actions: {
      enabled: ["quote", "create_lead"],
      maxAmount: 0,
      minTrustForAccountData: "verified",
    },
  },
  wholesale: {
    actions: {
      enabled: [
        "quote",
        "create_lead",
        "create_order",
        "reserve_stock",
        "issue_invoice",
      ],
      maxAmount: 25000,
      minTrustForAccountData: "verified",
    },
  },
  services: {
    actions: {
      enabled: ["quote", "create_lead", "book_appointment"],
      maxAmount: 0,
      minTrustForAccountData: "known",
    },
  },
  realestate: {
    actions: {
      enabled: ["create_lead", "book_appointment"],
      maxAmount: 0,
      minTrustForAccountData: "known",
    },
  },
};

export const BOT_PURPOSE_PRESETS: Record<
  BotPurposeType,
  Partial<BotConfigType>
> = {
  sales: {
    tone: { ...BOT_DEFAULT_TONE },
    escalation: { ...BOT_DEFAULT_ESCALATION, destination: "Equipo de ventas" },
  },
  support: {
    tone: {
      ...BOT_DEFAULT_TONE,
      length: "media",
      greeting: "¡Hola! Cuéntame qué necesitas y lo revisamos.",
    },
    actions: {
      enabled: ["create_ticket", "create_lead"],
      maxAmount: 0,
      minTrustForAccountData: "verified",
    },
    escalation: {
      ...BOT_DEFAULT_ESCALATION,
      destination: "Mesa de ayuda",
      onNegativeSentiment: true,
    },
  },
  hr: {
    tone: {
      ...BOT_DEFAULT_TONE,
      formality: "usted",
      emojis: "ninguno",
      length: "media",
      greeting: "Buen día. ¿En qué puedo ayudarle?",
      farewell: "Quedo atento. Buen día.",
    },
    escalation: { ...BOT_DEFAULT_ESCALATION, destination: "Recursos Humanos" },
    limits: {
      ...BOT_DEFAULT_LIMITS,
      forbiddenTopics: ["sueldos de terceros", "expedientes de otros"],
      canDiscount: false,
      canConfirmStock: false,
    },
    actions: { enabled: [], maxAmount: 0, minTrustForAccountData: "verified" },
  },
  other: {},
};

/** Serie (máximo 3 letras) de los pedidos que llegan desde Veta. */
export const VETA_DOCCODE = "VET";
