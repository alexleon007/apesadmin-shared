import { CLASIF_TYPES, VIEW_BOARD, VIEW_GALLERY, VIEW_TABLE } from "./consts";

// ─────────────────────────────────────────────────────────────────────────────
// SAMS
// ─────────────────────────────────────────────────────────────────────────────

export type Container = {
  id: string;
  name: string;
  image: string;
  imageId?: string;
  status: string;
  state: string;
  created: number;
  ports?: number[];
  exitCode?: number | null;
  tenantName?: string;
};

export type ContainerStats = {
  id: string;
  name: string;
  memUsage: number;
  memLimit: number;
  memPerc: string;
  cpuPerc?: string;
  blockRead?: number;
  blockWrite?: number;
};

export type ContainersByServer = {
  serverId: string;
  serverName: string;
  containers: Container[];
  error?: string;
};

export type Server = {
  id: string;
  name: string;
  host: string;
  status: string;
  cpuUsage: number;
  memoryUsage: number;
  totalMemory: number;
  usedMemory: number;
  uptime: number;
  hostname: string;
  location: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// WHATSAPP — tipos del servicio raw (apesadmin-backend/src/utils/types.ts)
// ─────────────────────────────────────────────────────────────────────────────

export type WappRawChatType = {
  id: {
    server: string;
    user: string;
    _serialized: string;
  };
  name?: string; // solo para grupos
  isGroup: boolean;
  isReadOnly: boolean;
  unreadCount: number;
  timestamp: number;
  archived: boolean;
  pinned: boolean;
  isMuted: boolean;
  muteExpiration?: number;
  ephemeralExpiration?: number;
  groupMetadata?: {
    id: string;
    owner: string;
    subject: string;
    creation: number;
    participants: {
      id: string;
      isAdmin: boolean;
      isSuperAdmin: boolean;
    }[];
  };
  lastMessage?: WappRawMessageType;
};

export type WappRawMessageLocation = {
  latitude: number;
  longitude: number;
  description?: string;
  options: any;
};

export type WappRawMessageMedia = {
  data: string; // base64
  mimetype: string;
  filename?: string;
  filesize?: number;
};

export type WappRawMessageType = {
  id: {
    fromMe: boolean;
    remote: string;
    id: string;
    _serialized: string;
  };
  body: string;
  type:
    | "chat"
    | "image"
    | "video"
    | "audio"
    | "ptt"
    | "document"
    | "sticker"
    | "location"
    | "vcard"
    | string;
  timestamp: number;
  from: string;
  to: string;
  fromMe?: boolean;
  author?: string; // solo para grupos
  hasMedia: boolean;
  isForwarded: boolean;
  isStatus: boolean;
  isStarred: boolean;
  isGroupMsg: boolean;
  mentionedIds?: string[];
  quotedMsgId?: string;
  chatId: string;
  mediaKey?: string;
  filename?: string;
  mimetype?: string;
  ack: number; // 0 = pending, 1 = sent, 2 = received, 3 = read, 4 = played
  downloadMedia: () => Promise<WappRawMessageMedia>;
  location?: WappRawMessageLocation;
};

// ─────────────────────────────────────────────────────────────────────────────
// WHATSAPP — tipos del plugin WappConnect (frontend UI)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Inbox omnicanal (APIs de Meta).
 *
 * Cloud API no expone historial: el backend guarda cada mensaje que entra por
 * webhook y cada uno que sale, y estas son las formas que devuelve. Nada aquí
 * es específico de WhatsApp — Instagram y Messenger usan los mismos tipos con
 * otro valor en `channel`.
 */
export type ChannelKeyType = "whatsapp" | "instagram" | "messenger";

export type ChannelAccountType = {
  idca: number;
  name: string;
  provider: string;
  channel: string;
  /** phone_number_id (WhatsApp), IG user id o page id. */
  externalId: string;
  businessId: string;
  displayName: string;
  lastcheck: string | null;
  lasterror: string;
  status: number;
  /**
   * Color de identificacion de ESTA cuenta, `#rrggbb`, o '' para ninguno.
   *
   * No es el color del canal — ese ya lo pone la marca en el icono. Este
   * distingue dos cuentas del mismo canal, que de otro modo comparten icono,
   * color y fila.
   */
  color: string;
  /** 1 = ya tiene token guardado. El token nunca viaja al frontend. */
  hasToken: number;
  /**
   * Usuarios con acceso a esta cuenta.
   *
   * Vacio NO significa "nadie": significa que la cuenta no esta restringida y
   * la ve toda la plataforma. Es la misma regla que users_mails en el correo,
   * y lo que evita que dar de alta un numero exija acordarse de asignarselo a
   * uno mismo antes de poder abrirlo.
   */
  channelUsers: number[];
};

/**
 * Bandeja: donde vive una conversacion. Una sola por conversacion.
 *
 * Es la division del trabajo —Ventas, Soporte, Cobranza—, no un estado. Por
 * eso es excluyente: una conversacion que estuviera en dos bandejas a la vez
 * no separaria nada.
 */
export type ChannelFolderType = {
  idcf: number;
  name: string;
  /** '#rrggbb' o '' para ninguno. */
  color: string;
};

/**
 * Etiqueta: como esta una conversacion. Varias a la vez.
 *
 * Al reves que la bandeja, se acumulan: "Pago pendiente" y "Urgente" no
 * compiten. Se pintan como DotBadges en la lista y en la cabecera del chat.
 */
export type ChannelLabelType = {
  idcl: number;
  name: string;
  /** '#rrggbb' o '' para ninguno. */
  color: string;
};

export type ChannelConversationType = {
  idcc: number;
  idca: number;
  channel: string;
  accountName: string;
  /** Color de la cuenta, denormalizado para no pedir la lista de cuentas. */
  accountColor: string;
  /** wa_id / IGSID / PSID del contacto. */
  externalId: string;
  name: string;
  /** URL firmada de nuestro bucket, regenerada en cada lectura. '' = ninguna. */
  avatar: string;
  idparty: number;
  lastMessage: string;
  lastMessageType: string;
  /** 1 = el último mensaje lo mandamos nosotros. */
  lastMessageOwner: number;
  lastMessageAt: string | null;
  /**
   * Ultimo mensaje ENTRANTE. De aqui sale la ventana de 24 h.
   *
   * Va aparte de `lastMessageAt` porque son cosas distintas: contestar mueve
   * el ultimo mensaje pero NO reabre la ventana. Solo la reabre que escriba
   * el contacto. Usar `lastMessageAt` dejaria la bandeja diciendo que se
   * puede escribir libre justo despues de cada respuesta nuestra, que es
   * exactamente cuando no se puede.
   *
   * null = nunca escribio: nunca hubo ventana.
   */
  lastInboundAt: string | null;
  unread: number;
  archived: number;
  pinned: number;
  /** Bandeja donde vive. 0 = sin clasificar. */
  folder: number;
  /** Etiquetas ya resueltas —nombre y color—, no solo sus ids: la lista de
      chats las pinta sin esperar al catalogo. */
  labels: ChannelLabelType[];
  isGroup: number;
  /** '' | suspended | deleted */
  groupStatus: string;
  partyVerified: boolean;
};

export type ChannelPartyLinkType = {
  idcc: number;
  idparty: number;
  partyName: string;
  partyTel: string;
  channel: string;
  isGroup: boolean;
  manual: boolean;
  telMatch: boolean;
  trust: BotContactTrustType;
  verifiedAt: string | null;
  verifiedBy: string;
};

/**
 * Adjunto de un mensaje, ya descargado de Meta y guardado por nosotros.
 *
 * Meta borra los archivos del webhook a los 30 dias y su URL exige el token
 * de la cuenta, asi que no sirve para pintar un <img>. El archivo se baja una
 * sola vez al recibirlo y se guarda en la tabla `media` (table_media =
 * 'channel_messages', idtarget_media = idcm); lo que viaja al frontend es una
 * URL firmada temporal, regenerada en cada lectura.
 */
export type ChannelMediaType = {
  idmedia: number;
  /** Nombre original si el canal lo manda; si no, uno derivado del tipo. */
  name: string;
  mime: string;
  /** Bytes. 0 = el canal no lo informo. */
  size: number;
  /** URL firmada de GCS. Caduca: no guardarla ni cachearla. */
  url: string;
};

export type ChannelMessageType = {
  idcm: number;
  idcc: number;
  externalId: string;
  /** 1 = saliente. */
  owner: number;
  type: string;
  body: string;
  payload: Record<string, any>;
  /** sent | delivered | read | failed | received */
  status: string;
  error: string;
  sentAt: string;
  /** null = mensaje sin adjunto, o adjunto que no se pudo descargar. */
  media?: ChannelMediaType | null;
  sender: string;
  senderName: string;
};

export type ChannelGroupParticipantType = {
  waId: string;
  name: string;
};

export type ChannelGroupJoinRequestType = {
  id: string;
  waId: string;
  name: string;
  createdAt: string | null;
};

export type ChannelGroupType = {
  idcc: number;
  externalId: string;
  subject: string;
  description: string;
  /** auto_approve | approval_required */
  approvalMode: string;
  suspended: boolean;
  createdAt: string | null;
  inviteLink: string;
  participants: ChannelGroupParticipantType[];
  total: number;
  joinRequests: ChannelGroupJoinRequestType[];
};

/**
 * Contrato agnóstico de canal (lo consume el backend).
 *
 * Todo lo que entra por el webhook de Meta se normaliza a estas formas ANTES
 * de tocar la base de datos, así que agregar Instagram significa escribir un
 * adaptador nuevo, no tocar el controlador, el store ni la UI.
 */

/** Contraparte humana de la conversación (wa_id, IGSID, PSID). */
export type NormalizedContactType = {
  externalId: string;
  name: string;
};

/**
 * Referencia a un adjunto tal como viene en el webhook: todavia no hay bytes.
 * El adaptador la extrae de su propio formato; quien la descarga es el
 * backend, que es el unico que tiene el token de la cuenta.
 */
export type NormalizedMediaRefType = {
  /** Id del archivo en Meta. Caduca a los 30 dias. */
  externalId: string;
  /**
   * URL directa al archivo, cuando el canal la manda en vez de un id.
   *
   * WhatsApp entrega un media id que hay que canjear en Graph; Instagram y
   * Messenger entregan ya la URL del CDN dentro de `attachments[].payload`.
   * Son dos formas de descarga distintas, no dos nombres del mismo dato: si
   * viene `url` se baja de ahi y `externalId` queda vacio.
   */
  url?: string;
  /** Puede venir vacio: Graph lo confirma al pedir la metadata. */
  mime: string;
  /** Solo los documentos traen nombre; el resto se deriva del tipo. */
  filename: string;
};

export type NormalizedMessageType = {
  /** Id de la cuenta receptora en Meta: phone_number_id / ig id / page id. */
  accountExternalId: string;
  contact: NormalizedContactType;
  /** Id del mensaje en Meta (wamid...). Vacío = no deduplicable. */
  externalId: string;
  /** 1 = salió de nosotros, 0 = lo mandó el contacto. */
  owner: 0 | 1;
  type: string;
  body: string;
  payload: Record<string, any>;
  sentAt: Date;
  status: string;
  /** Adjunto pendiente de descargar. Ausente = mensaje sin media. */
  media?: NormalizedMediaRefType | null;
  /**
   * Id de la WhatsApp Business Account, tomado de `entry.id` del webhook.
   *
   * No se pide en el alta porque no hace falta para recibir ni para enviar:
   * el webhook resuelve por phone_number_id y los envios cuelgan del numero.
   * Solo las PLANTILLAS viven en el WABA, y ese id no se puede deducir del
   * numero — Graph no expone el campo. Asi que se recoge de aqui, que es el
   * unico sitio donde Meta lo regala.
   *
   * Ausente en los canales que no son WhatsApp.
   */
  accountBusinessId?: string;
  author?: NormalizedContactType;
};

/**
 * Acuse de recibo de un mensaje saliente (sent → delivered → read | failed).
 *
 * WhatsApp identifica el mensaje acusado por su id (`externalId`). Messenger
 * e Instagram no siempre: el evento `read` no trae ids, trae una marca de
 * agua — "todo lo que le mandé a este contacto hasta este instante ya lo
 * leyó". Por eso el acuse admite las dos formas y quien lo aplica decide:
 * con `externalId` se actualiza un mensaje, con `watermark` un rango.
 */
export type NormalizedStatusType = {
  accountExternalId: string;
  /** Vacio en los acuses por marca de agua. */
  externalId: string;
  status: string;
  error: string;
  /** Contraparte del chat acusado. Sólo en acuses por marca de agua. */
  contactExternalId?: string;
  /** Instante hasta el que aplica el acuse. Sólo en acuses por marca de agua. */
  watermark?: Date;
};

/**
 * Edición de un mensaje ya enviado.
 *
 * Instagram deja editar un DM y avisa por `message_edit`, con el MISMO `mid`
 * y el texto nuevo. No es un mensaje aparte: si se tratara como tal, cada
 * corrección de dedo dejaría una burbuja duplicada en el chat.
 *
 * Puede llegar de un mensaje que nunca vimos —la cuenta se dio de alta
 * después, o el webhook estuvo caído—, así que quien la aplica tiene que
 * poder insertarla y no sólo actualizar.
 */
export type NormalizedEditType = {
  accountExternalId: string;
  /** PSID / IGSID de la contraparte: sin él no hay conversación a la que ir. */
  contactExternalId: string;
  /** `mid` del mensaje editado. Es la llave contra `externalid_cm`. */
  externalId: string;
  body: string;
  /** 1 = editamos nosotros, 0 = editó el contacto. */
  owner: 0 | 1;
  editedAt: Date;
  payload: Record<string, any>;
};

export type NormalizedGroupEventType = {
  accountExternalId: string;
  groupExternalId: string;
  type: string;
  subject: string;
  error: string;
  payload: Record<string, any>;
  at: Date;
};

export type ParsedWebhookType = {
  messages: NormalizedMessageType[];
  statuses: NormalizedStatusType[];
  /** Ausente en los canales que no admiten edición (WhatsApp Cloud). */
  edits?: NormalizedEditType[];
  groups?: NormalizedGroupEventType[];
};

export type ChannelRecipientKindType = "individual" | "group";

export type ChannelSendTextParamsType = {
  accountExternalId: string;
  accessToken: string;
  to: string;
  body: string;
  recipientType?: ChannelRecipientKindType;
};

export type ChannelSendTextResultType = {
  externalId: string;
  error?: string;
  /**
   * Id del contacto tal y como lo tiene Meta, cuando la respuesta del envio
   * lo trae.
   *
   * No siempre coincide con lo que se marco. WhatsApp normaliza el numero
   * —Mexico es el caso conocido: se escribe `521...` y Meta responde y manda
   * los webhooks con `52...`— y la conversacion se empareja por ese id. Sin
   * esto, escribir primero a un numero abria un chat con la forma marcada y
   * la respuesta del contacto abria OTRO con la forma de Meta.
   *
   * Vacio o ausente significa que el canal no lo informa: quien llama se
   * queda con el destino que uso.
   */
  contactExternalId?: string;
};

/**
 * Envio de un adjunto.
 *
 * `url` es una URL publica temporal NUESTRA, no una ruta del disco: los tres
 * canales de Meta descargan el archivo ellos mismos desde donde se les diga.
 * Por eso el adjunto se guarda primero en nuestro almacenamiento y lo que
 * viaja a Meta es un enlace firmado.
 *
 * El camino alterno —subir los bytes a `/{phone_number_id}/media` en WhatsApp
 * y a `/me/message_attachments` en Messenger— son dos formatos distintos, deja
 * el archivo solo en Meta (que lo borra a los 30 dias) y obligaria a bajarlo
 * de vuelta para pintar la burbuja. Con el enlace hay un solo camino para los
 * tres canales y el archivo queda de nuestro lado, que es lo que la burbuja
 * necesita para pintarse igual que un adjunto recibido.
 */
export type ChannelSendMediaParamsType = {
  accountExternalId: string;
  accessToken: string;
  to: string;
  /** image | video | audio | document. */
  type: string;
  /** URL publica temporal desde la que Meta baja el archivo. */
  url: string;
  /** Pie de foto. Vacio = sin pie; no todos los canales lo admiten. */
  caption: string;
  filename: string;
  mime: string;
  recipientType?: ChannelRecipientKindType;
};

/**
 * Plantilla aprobada de WhatsApp.
 *
 * Fuera de la ventana de 24 h Cloud API rechaza cualquier mensaje libre, y lo
 * unico que deja pasar es una plantilla que Meta haya aprobado antes. No se
 * pueden crear al vuelo: se redactan en el Administrador de WhatsApp, pasan
 * revision y solo entonces se pueden enviar.
 *
 * Es un concepto de WhatsApp y de nadie mas. Messenger e Instagram tienen su
 * propia ventana de 24 h pero no plantillas: alli lo que existe son etiquetas
 * de mensaje, que son otra cosa y no se piden a Graph asi.
 */
export type ChannelTemplateType = {
  name: string;
  /** Codigo de idioma de Meta: es_MX, en_US. Va junto al nombre al enviar. */
  language: string;
  /** MARKETING | UTILITY | AUTHENTICATION. */
  category: string;
  /**
   * Texto del cuerpo tal cual lo aprobo Meta, con sus `{{1}}` sin sustituir.
   * Es lo que se previsualiza y de donde salen los huecos a rellenar.
   */
  body: string;
  /** Cuantos `{{n}}` tiene el cuerpo. 0 = se envia sin parametros. */
  variables: number;
  /** Texto de la cabecera si es de texto; '' si no tiene o es de archivo. */
  header: string;
  /** TEXT | IMAGE | VIDEO | DOCUMENT | LOCATION | '' cuando no hay cabecera. */
  headerType: string;
  /** Cuantos `{{n}}` tiene la cabecera de texto. */
  headerVariables: number;
  footer: string;
  /** Rotulos de los botones, solo para previsualizar. */
  buttons: string[];
  /**
   * Por que NO se puede enviar desde aqui, o '' si se puede.
   *
   * Una plantilla con cabecera de imagen exige que el envio adjunte esa
   * imagen, y una con boton dinamico exige el valor del boton. Enviarlas sin
   * eso no manda un mensaje incompleto: Graph rechaza el envio entero. Se
   * listan igualmente, con el motivo a la vista, porque ocultarlas dejaria al
   * usuario buscando en la bandeja una plantilla que si existe en Meta.
   */
  unsupported: string;
};

export type ChannelTemplateListParamsType = {
  /** Id del WABA. Las plantillas cuelgan de ahi, no del numero. */
  businessId: string;
  accessToken: string;
};

export type ChannelSendTemplateParamsType = {
  accountExternalId: string;
  accessToken: string;
  to: string;
  name: string;
  language: string;
  /** Valores de los `{{n}}` del cuerpo, en orden. */
  variables: string[];
  /** Valores de los `{{n}}` de la cabecera de texto, en orden. */
  headerVariables: string[];
  recipientType?: ChannelRecipientKindType;
};

export type ChannelProbeParamsType = {
  accountExternalId: string;
  accessToken: string;
};

export type ChannelProbeResultType = {
  displayName: string;
  businessId: string;
  detail: Record<string, any>;
};

export type ChannelProfileParamsType = {
  accountExternalId: string;
  accessToken: string;
  /** PSID / IGSID del contacto. */
  contactExternalId: string;
};

export type ChannelProfileResultType = {
  /** Vacío = Graph no lo devolvió; se conserva lo que ya hubiera. */
  name: string;
  /**
   * URL de la foto de perfil en el CDN de Meta.
   *
   * No se guarda tal cual: Meta la firma y caduca en días, así que un <img>
   * apuntando ahí funciona hoy y sale roto la semana que viene. El archivo se
   * baja y se queda en nuestro bucket, igual que los adjuntos.
   *
   * Vacío = el contacto no tiene foto, o el canal no la entrega.
   */
  avatar: string;
};

export type ChannelAdapterType = {
  channel: ChannelKeyType;
  /**
   * Valor del campo `object` del webhook que le pertenece a este canal.
   * Meta manda "whatsapp_business_account" | "instagram" | "page".
   */
  webhookObject: string;
  parseWebhook(body: any): ParsedWebhookType;
  sendText(
    params: ChannelSendTextParamsType,
  ): Promise<ChannelSendTextResultType>;
  /**
   * Envia un adjunto. No es opcional: los tres canales de Meta lo soportan, y
   * dejarlo opcional trasladaria el fallo de un canal sin implementar al
   * momento de pulsar el clip en vez de a la compilacion.
   */
  sendMedia(
    params: ChannelSendMediaParamsType,
  ): Promise<ChannelSendTextResultType>;
  /** Valida credenciales contra Graph y devuelve cómo se llama la cuenta. */
  probe(params: ChannelProbeParamsType): Promise<ChannelProbeResultType>;
  /**
   * Nombre y foto del contacto, para los canales cuyo webhook no los manda.
   *
   * WhatsApp no implementa esto, y no por olvido: la Cloud API entrega el
   * nombre en cada evento y NO expone la foto de perfil de nadie: no hay
   * endpoint que la dé. Ahí la lista se queda con la inicial.
   *
   * Instagram y Messenger sólo mandan el id, así que sin esta llamada la
   * lista de chats muestra PSIDs de 16 dígitos y ni una cara. Es opcional
   * porque cuesta una petición a Graph, y quien la define asume que se llama
   * una vez por conversación, no una por mensaje.
   */
  fetchProfile?(
    params: ChannelProfileParamsType,
  ): Promise<ChannelProfileResultType>;
  /**
   * Plantillas aprobadas de la cuenta.
   *
   * Solo WhatsApp. Es opcional y no un metodo vacio en los demas porque el
   * frontend pregunta al adaptador si el canal tiene plantillas antes de
   * ofrecer el boton: con una lista vacia no podria distinguir "este canal no
   * tiene plantillas" de "las tiene pero ninguna aprobada", y son dos avisos
   * distintos para el usuario.
   */
  listTemplates?(
    params: ChannelTemplateListParamsType,
  ): Promise<ChannelTemplateType[]>;
  /** Envia una plantilla. Va con listTemplates: quien tiene una tiene la otra. */
  sendTemplate?(
    params: ChannelSendTemplateParamsType,
  ): Promise<ChannelSendTextResultType>;
};

export type WappChatListType = {
  idch: number;
  type: string;
  chatName: string;
  idnumber: string;
  number: string;
  unreadCount: number;
  timestamp: string;
  archived: boolean;
  pinned: boolean;
  isMuted: boolean | undefined;
  profilePicUrl: string;
  lastMessageOwner: boolean;
  lastMessageBody: string;
  lastMessageAck: number;
  lastMessageTimestamp: number;
  lastMessageType: string;
  avatar: "";
  labels: {
    id: string;
    hexColor: string;
    name: string;
  }[];
  schedules: {}[];
};

export type WappChatType = {
  idcb: string;
  author: string;
  fromMe: boolean;
  ack: number;
  body: string;
  hasMedia: boolean;
  type: string;
  mimetype: string;
  mediaUrl: string;
  location: {
    latitude: number;
    longitude: number;
    options: any;
  };
  timestamp: string;
  from: string;
  to: string;
};

export type WappQuickAnswerType = {
  idqa: number;
  qauserid: number;
  qashortcut: string;
  qaquickanswer: string;
};

export type WappScheduledMessage = {
  idsm: number;
  name: string;
  body: string;
  date: string;
  status: number;
};

export type WappTagType = {
  idtag: number;
  idwtag: string;
  tagname: string;
  tagcolor: string;
  custom: {
    custom: boolean;
    shareable: boolean;
    contactnumber: number;
  };
};

export type WappUserType = {
  iduser: number;
  username: string;
  name: string;
  mail: string;
  levelUser: number;
  whatsappSync: boolean;
  profileImage: string;
  loggedIn: boolean;
};

export type WappLegacyPartyFieldType =
  | "partyzone"
  | "partyclas"
  | "partysubclas"
  | "partystatusinbox"
  | "partyorigin"
  | "partytype"
  | "partyagentname";

export type WappChatFieldType = "idcls" | "idcfs";

export type WappMapFieldType = "party" | "pipelines";

export type WappGrouperSelectionType = {
  idcls?: number[];
  idcfs?: number[];
  party?: Record<string, string[]>;
  pipelines?: Record<string, string[]>;
} & Partial<Record<WappLegacyPartyFieldType, string[]>>;

export type WappGrouperItemType = {
  key: string;
  name: string;
  color?: string;
  value: number | string;
};

export type WappRecipientType = {
  key: string;
  name: string;
  channel: string;
  phone: string;
  idcc?: number;
  idca?: number;
  idparty?: number;
  lastInboundAt: string | null;
};

export type WappSendModeType = "free" | "template";

export type WappContactFiltersType = {
  idca?: number;
  idcf?: number;
  idcl?: number;
  window?: "open" | "closed";
};

export type WappPartyFiltersType = {
  partyzone?: string;
  partyclas?: string;
  partysubclas?: string;
  partystatusinbox?: string;
  partyagentname?: string;
};

export type WappComposerStartType = {
  source?: "contacts" | "parties";
  contactFilters?: WappContactFiltersType;
  partyFilters?: WappPartyFiltersType;
  recipients?: WappRecipientType[];
  mode?: WappSendModeType;
};

export type ChannelAnalysisType = {
  idcan: number;
  from: string;
  to: string;
  tasks: number;
  records: number;
  userName: string;
  createdAt: string;
};

export type ChannelAnalysisItemType = {
  text: string;
  date: string;
};

export type ChannelScheduledStatusType =
  | "pending"
  | "sending"
  | "sent"
  | "failed";

export type ChannelScheduledMessageType = {
  idcs: number;
  idcc: number;
  name: string;
  avatar: string;
  body: string;
  sendAt: string;
  status: ChannelScheduledStatusType;
  error: string;
};

export type ChannelCatalogTemplateType = ChannelTemplateType & {
  status?: string;
  id?: string;
};

/**
 * Tablero de reportes de la bandeja. Los conteos de `conversations` son de
 * las conversaciones con al menos un mensaje en el rango (sin grupos), pero
 * el estado que se reporta —pendiente, en visto, sin leer— es el de ahora.
 * `windows` no depende del rango: son las ventanas de 24 h de este momento.
 */
export type ChannelStatsType = {
  /** 'YYYY-MM-DD', inclusivos, en la zona del sistema. */
  from: string;
  to: string;
  /** Por hora cuando el rango es un solo día. */
  bucket: "hour" | "day";
  conversations: {
    active: number;
    started: number;
    customerReplied: number;
    pending: number;
    seen: number;
    unread: number;
  };
  windows: {
    open: number;
    closing: number;
  };
  messages: {
    inbound: number;
    outbound: number;
    bot: number;
    templates: number;
    /** Mediana entre que el cliente escribe y le contestamos. null = sin datos. */
    medianReplySeconds: number | null;
  };
  /** `slot` es "HH" por hora o "YYYY-MM-DD" por día, en la zona del sistema. */
  activity: { slot: string; inbound: number; outbound: number }[];
  /** Esperando respuesta: primero las de ventana abierta que cierran antes. */
  pending: ChannelConversationType[];
};

/** Estado actual de una conversación según su último mensaje. */
export type ChannelStatsStateType =
  | "pending"
  | "archived"
  | "seen"
  | "unread"
  | "failed";

/** Una fila por conversación con actividad en el rango: el reporte plano. */
export type ChannelStatsRowType = {
  idcc: number;
  name: string;
  externalId: string;
  channel: string;
  accountName: string;
  /** Cliente del ERP ligado por teléfono. '' = ninguno. */
  partyName: string;
  folderName: string;
  labels: string[];
  /** Su primer mensaje cayó en el rango. */
  started: boolean;
  inbound: number;
  outbound: number;
  bot: number;
  templates: number;
  /** Primer mensaje dentro del rango. */
  firstAt: string;
  lastMessageAt: string | null;
  lastInboundAt: string | null;
  state: ChannelStatsStateType;
  medianReplySeconds: number | null;
};

// ─────────────────────────────────────────────────────────────────────────────
// WHATSAPP — chatbots del plugin WappConnect (frontend UI)
// ─────────────────────────────────────────────────────────────────────────────

export type BotTrustLevelType = 1 | 2 | 3;

export type BotKnowledgeKindType =
  | "faq"
  | "policy"
  | "flow"
  | "identity"
  | "document_chunk"
  | "correction";

export type BotKnowledgeSourceType =
  | "apes_admin"
  | "manual"
  | "document"
  | "conversation_mining"
  | "sandbox_correction"
  | "shadow_correction";

export type BotKnowledgeStatusType = "pending_review" | "active" | "archived";

export type BotKnowledgeType = {
  id: number;
  type: BotKnowledgeKindType;
  trustLevel: BotTrustLevelType;
  source: BotKnowledgeSourceType;
  question: string;
  answer: string;
  status: BotKnowledgeStatusType;
  frequency: number;
  examples: string[];
  confidence: number;
  updatedAt: string;
};

export type BotDocumentType = {
  id: number;
  name: string;
  mime: string;
  size: number;
  process: "pending" | "processing" | "ready" | "failed";
  error: string;
  chars: number;
  chunks: number;
  active: boolean;
  createdAt: string;
};

export type BotConflictKindType =
  | "data_mismatch"
  | "missing_entity"
  | "internal_contradiction"
  | "stale_content"
  | "ambiguity"
  | "coverage_gap";

export type BotConflictSeverityType = "critical" | "high" | "medium" | "low";

export type BotConflictResolutionType =
  | "convert_to_dynamic"
  | "use_canonical"
  | "fix_in_admin"
  | "use_declared"
  | "discard_object";

export type BotConflictType = {
  id: string;
  type: BotConflictKindType;
  severity: BotConflictSeverityType;
  objects: string[];
  canonicalValue?: string;
  declaredValue?: string;
  suggestedPlaceholder?: string;
  canonicalUpdatedAt?: string;
  status: "open" | "resolved" | "accepted_exception";
  resolution?: BotConflictResolutionType;
  justification?: string;
};

export type BotToneType = {
  formality: "tu" | "usted" | "mixto";
  emojis: "ninguno" | "moderado" | "frecuente";
  length: "breve" | "media" | "extensa";
  greeting: string;
  farewell: string;
  phrases: string[];
};

export type BotEscalationType = {
  onExplicitRequest: boolean;
  onUnrecognized: boolean;
  unrecognizedThreshold: number;
  onNegativeSentiment: boolean;
  keywords: string[];
  destination: string;
  scheduleFrom: string;
  scheduleTo: string;
  transferMessage: string;
  offHoursMessage: string;
  resumeAfterHours: number;
};

export type BotLimitsType = {
  forbiddenTopics: string[];
  canDiscount: boolean;
  discountCap: number;
  canConfirmStock: boolean;
  canPromiseDelivery: boolean;
  onUnknown: "escalate" | "say_unknown" | "both";
  privacyNotice: boolean;
  identifyAsBot: boolean;
  retentionDays: number;
};

export type BotContactTrustType = "verified" | "known" | "unknown";

export type BotActionType =
  | "quote"
  | "create_order"
  | "reserve_stock"
  | "book_appointment"
  | "send_statement"
  | "create_lead"
  | "create_ticket"
  | "issue_invoice";

export type BotActionsType = {
  enabled: BotActionType[];
  maxAmount: number;
  minTrustForAccountData: BotContactTrustType;
};

export type BotActionStatusType = "simulated" | "proposed" | "done" | "failed";

export type BotActionRecordType = {
  tool: string;
  input: Record<string, unknown>;
  status: BotActionStatusType;
  result?: unknown;
  error?: string;
};

export type BotStockModeType = "off" | "available" | "quantity";

export type BotCatalogAccessType = {
  enabled: boolean;
  pricelist: number;
  stock: BotStockModeType;
  families: number[];
};

export type BotAccountAccessType = {
  orders: boolean;
  balance: boolean;
};

export type BotAccessType = {
  catalog: BotCatalogAccessType;
  account: BotAccountAccessType;
};

export type BotPurposeType = "sales" | "support" | "hr" | "other";

export type BotModeType = "draft" | "shadow" | "autonomous";

export type BotStepType = "link" | "rules" | "publish";

export type BotMiningStatusType = "idle" | "running" | "done" | "failed";

export type BotReadinessCriterionType = {
  id: string;
  label: string;
  weight: number;
  blocking: boolean;
  met: boolean;
  detail: string;
};

export type BotSourceType = { id: string; label: string };

export type BotSandboxMessageType = {
  id: string;
  role: "user" | "bot";
  text: string;
  sources?: BotSourceType[];
  escalate?: boolean;
  corrected?: boolean;
  actions?: BotActionRecordType[];
};

export type BotPreviewTurnType = Pick<
  BotSandboxMessageType,
  "role" | "text" | "escalate" | "actions"
>;

export type BotAccountType = {
  idca: number;
  name: string;
  channel: string;
  color: string;
};

export type BotLabelType = { idcl: number; name: string; color: string };

export type BotScopeType = { idcas: number[]; idcls: number[] };

export type BotSummaryType = {
  id: number;
  name: string;
  mode: BotModeType;
  accounts: BotAccountType[];
  labels: BotLabelType[];
  pendingImprovements: number;
  pendingReplies: number;
  documents: number;
  updatedAt: string;
};

export type BotSettingsType = {
  model: string;
  timezone: string;
  replyDelaySeconds: number;
  fullContextChars: number;
};

export type BotConfigType = {
  name: string;
  purpose: BotPurposeType | "";
  description: string;
  vertical: string;
  valueProp: string;
  differentiators: string[];
  tone: BotToneType;
  escalation: BotEscalationType;
  limits: BotLimitsType;
  actions: BotActionsType;
  access: BotAccessType;
  settings: BotSettingsType;
};

export type BotDraftType = BotConfigType & {
  id: number;
  mode: BotModeType;
  accounts: BotAccountType[];
  labels: BotLabelType[];
  miningStatus: BotMiningStatusType;
  miningDays: number;
  miningStats: { conversations?: number; questions?: number };
  miningError: string;
  knowledge: BotKnowledgeType[];
  documents: BotDocumentType[];
  sandbox: BotSandboxMessageType[];
};

export type BotTestResultType = {
  reply: string;
  action: "answer" | "unknown" | "escalate";
  reason: string;
  sources: BotSourceType[];
  messages: string[];
  escalate: boolean;
  knowledgeMode: "full" | "search" | "empty";
  actions?: BotActionRecordType[];
};

export type ConversationBotType = {
  bot: { id: number; name: string; mode: BotModeType };
  paused: boolean;
  reason: string;
  pausedAt: string | null;
  pending: {
    id: number;
    draft: string;
    action: string;
    reason: string;
    sources: BotSourceType[];
    actions?: BotActionRecordType[];
  } | null;
} | null;

// ─────────────────────────────────────────────────────────────────────────────
// CFDI (apesadmin-backend/src/types/types.ts)
// ─────────────────────────────────────────────────────────────────────────────

export type CfdiDataType = {
  version: "4.0";
  serie: string;
  folio: string;
  fecha: string; // formato ISO: YYYY-MM-DDTHH:mm:ss
  noCertificado: string;
  certificado: string;
  sello: string;
  lugarExpedicion: string;
  formaPago: string;
  metodoPago: string;
  condicionesDePago?: string;
  tipoDeComprobante: "I" | "E" | "T" | "P" | "N";
  exportacion: string;
  subtotal: number;
  descuento?: number;
  total: number;
  moneda: "MXN" | "USD";
  tipoCambio?: number;
  emisor: {
    rfc: string;
    nombre: string;
    regimenFiscal: string;
  };
  receptor: {
    rfc: string;
    nombre: string;
    usoCFDI: string;
    domicilioFiscal: string;
    regimenFiscal: string;
    // Sólo con el RFC genérico extranjero: clave c_Pais (3 letras) y número de
    // registro tributario del receptor en ese país.
    residenciaFiscal?: string;
    numRegIdTrib?: string;
  };
  conceptos: CFDIConceptoType[];
  impuestos?: {
    TotalImpuestosTrasladados?: number;
    TotalImpuestosRetenidos?: number;
    Traslados?: Array<{
      Base: number;
      Impuesto: string;
      TipoFactor: string;
      TasaOCuota: string;
      Importe: number;
    }>;
    Retenciones?: Array<{
      Impuesto: string;
      Importe: number;
    }>;
  };
  relacionados?: CfdiRelacionadosType[];
  informacionGlobal?: { periodicidad: string; meses: string; anio: string };
  comercioExterior?: boolean;
};

export type CfdiRelacionadosType = { tipoRelacion: string; uuids: string[] };

export type CFDIConceptoType = {
  ClaveProdServ: string;
  // Sólo la usa la factura global: referencia el/los folio(s) de las
  // operaciones (tickets/notas) que ampara el concepto agregado.
  NoIdentificacion?: string;
  Cantidad: number;
  ClaveUnidad: string;
  Descripcion: string;
  ValorUnitario: number;
  Importe: number;
  Descuento?: number;
  ObjetoImp?: string;
  Impuestos?: {
    Traslados?: CFDIImpuestoType[];
    Retenciones?: CFDIImpuestoType[];
  };
};

export type CFDIImpuestoType = {
  Base: number;
  Impuesto: string;
  TipoFactor: string;
  TasaOCuota: string;
  Importe: number;
};

export type CFDIDoctoRelacionadoType = {
  idDocumento: string;
  folio: string;
  monedaDR: string;
  equivalenciaDR?: number;
  numParcialidad: number;
  impSaldoAnt: number;
  impPagado: number;
  impSaldoInsoluto: number;
  objetoImpDR: "01" | "02";
  impuestosDR?: {
    traslados?: CFDIImpuestoType[];
    retenciones?: CFDIImpuestoType[];
  };
};

export type CfdiPagoDataType = {
  version: "4.0";
  serie: string;
  folio: string;
  fecha: string;
  noCertificado: string;
  certificado: string;
  sello: string;
  lugarExpedicion: string;
  exportacion: string;
  emisor: {
    rfc: string;
    nombre: string;
    regimenFiscal: string;
  };
  receptor: {
    rfc: string;
    nombre: string;
    usoCFDI: "CP01";
    domicilioFiscal: string;
    regimenFiscal: string;
    // Sólo con el RFC genérico extranjero: clave c_Pais (3 letras) y número de
    // registro tributario del receptor en ese país.
    residenciaFiscal?: string;
    numRegIdTrib?: string;
  };
  pago: {
    fechaPago: string;
    formaDePagoP: string;
    monedaP: string;
    tipoCambioP?: number;
    monto: number;
    doctosRelacionados: CFDIDoctoRelacionadoType[];
    impuestosP?: {
      traslados?: CFDIImpuestoType[];
      retenciones?: CFDIImpuestoType[];
    };
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// ERP — tipos compartidos (frontend + backend)
// ─────────────────────────────────────────────────────────────────────────────

export type ActionUserValueType = {
  enabled: boolean;
  scope?: "own" | "team" | "all";
  team?: number[];
};

export type ClockType = "in" | "break_start" | "break_end" | "out";
export type ClasificationsType = {
  idclas: number;
  name: string;
  type: string;
  level: number;
  color: string;
  status: number;
  /** Liga firmada temporal a la imagen (logo de las marcas de Veta); null = sin imagen. */
  image?: string | null;
};
export type ClasifTypeKey = (typeof CLASIF_TYPES)[number];
export type AttendanceStatusType = "idle" | "working" | "onBreak";

export type AccountingAccountType = {
  idacc: number;
  idcmp: number;
  code: string;
  name: string;
  type: string;
  nature: string;
  idparent: number;
  level: number;
  allowsmovements: number;
  satgroupcode: string;
  /** Clasificacion para el Estado de Resultados. Ver STMT_GROUP_OPTIONS. */
  stmtgroup: string;
  currency: string;
  status: number;
  createdat?: string;
};

export type AccountingProfileType = {
  idaccprof: number;
  idcmp: number;
  code: string;
  name: string;
  type: string;
  status: number;
  accountscount?: number;
};

export type AccountingProfileDetailType = AccountingProfileType & {
  accounts: Record<string, number>;
};

export type AccountingEntityAccountType = {
  idaccentity: number;
  idcmp: number;
  entitytype: string;
  idtarget: number;
  accounttype: string;
  idaccount: number;
  status: number;
  iduser?: number;
  createdat?: string;
  updatedat?: string;
};

export type AccountingTaxCatalogType = {
  idtax: number;
  code: string;
  name: string;
  clas: string;
  order: number;
};

// ---- Polizas contables ----
export type AccountingEntryType = {
  idaccent: number;
  idcmp: number;
  /** diario | ingresos | egresos */
  type: string;
  serie: string;
  /** Folio consecutivo; 0 mientras es borrador. */
  number: number;
  date: string;
  concept: string | null;
  /** '' (manual) | orders | purchaseorders | payments | inventory_movs */
  doctype: string;
  iddoc: number;
  /** manual | auto */
  source: string;
  currency: string;
  exchangerate: number;
  totaldebit: number;
  totalcredit: number;
  /** 0 borrador | 1 contabilizada | -2 cancelada */
  status: number;
  /** idaccent de la poliza que esta reversa; 0 si no es reversa. */
  idreverses?: number;
  /** true si esta poliza ya tiene una reversa contabilizada. */
  reversed?: boolean;
  iduser?: number;
  canceliduser?: number;
  canceldate?: string | null;
  cancelobs?: string | null;
  createdat?: string;
  updatedat?: string;
};

export type AccountingEntryDetType = {
  idaccentd?: number;
  idaccount: number;
  code?: string;
  name?: string;
  debit: number;
  credit: number;
  concept: string;
  idthird?: number;
  thirdtype?: string;
  thirdname?: string;
  order: number;
};

export type AccountingEntryDetailType = AccountingEntryType & {
  partidas: AccountingEntryDetType[];
};

// ---- Balanza de comprobacion ----
export type TrialBalanceRowType = {
  idacc: number;
  code: string;
  name: string;
  type: string;
  nature: string;
  idparent: number;
  level: number;
  allowsmovements: number;
  stmtgroup: string;
  depth: number;
  hasChildren: boolean;
  hasActivity: boolean;
  openingDebit: number;
  openingCredit: number;
  periodDebit: number;
  periodCredit: number;
  closingDebit: number;
  closingCredit: number;
  openingBalance: number;
  closingBalance: number;
};

export type TrialBalanceResponseType = {
  period: { dateFrom: string; dateTo: string };
  rows: TrialBalanceRowType[];
  totals: {
    openingDebit: number;
    openingCredit: number;
    periodDebit: number;
    periodCredit: number;
    closingDebit: number;
    closingCredit: number;
  };
  balanced: boolean;
};

export type AccountLedgerMovementType = {
  idaccent: number;
  folio: string;
  type: string;
  date: string;
  concept: string;
  doctype: string;
  iddoc: number;
  debit: number;
  credit: number;
  balance: number;
};

// ---- Libros contables ----
export type JournalEntryType = {
  idaccent: number;
  folio: string;
  type: string;
  date: string;
  concept: string;
  totaldebit: number;
  totalcredit: number;
  lines: {
    code: string;
    name: string;
    concept: string;
    debit: number;
    credit: number;
  }[];
};

export type LedgerAccountType = {
  idacc: number;
  code: string;
  name: string;
  nature: string;
  openingBalance: number;
  closingBalance: number;
  totalDebit: number;
  totalCredit: number;
  movements: AccountLedgerMovementType[];
};

// ---- Polizas recurrentes ----
export type AccountingRecurringLine = {
  idaccount: number;
  debit: number;
  credit: number;
  concept: string;
};

export type AccountingRecurringType = {
  idaccrec: number;
  idcmp: number;
  name: string;
  type: string;
  concept: string | null;
  dayofmonth: number;
  nextrun: string;
  lastrun: string | null;
  lines: AccountingRecurringLine[];
  status: number;
};

// ---- Contabilidad electronica SAT ----
export type SatCodigoAgrupador = {
  codigo: string;
  nombre: string;
  nivel: number | null;
};

export type ContaeStatusType = {
  hasFiel: boolean;
  rfc: string;
  accounts: number;
  accountsWithCode: number;
  accountsInvalidCode: number;
  closedThrough: string | null;
};

export type ContaeFileType = {
  doc: "catalogo" | "balanza" | "polizas" | "auxctas" | "auxfol";
  filename: string;
  xmlBase64: string;
  warnings: string[];
};

// ---- Estados financieros ----
export type StatementLineType = {
  idacc: number;
  code: string;
  name: string;
  amount: number;
};

export type StatementSectionType = {
  key: string;
  total: number;
  accounts: StatementLineType[];
};

export type IncomeStatementResponseType = {
  period: { dateFrom: string; dateTo: string };
  sections: Record<string, StatementSectionType>;
  subtotals: {
    totalRevenue: number;
    totalCostOfSales: number;
    grossProfit: number;
    totalOperatingExpense: number;
    operatingProfit: number;
    totalOtherIncome: number;
    totalOtherExpense: number;
    totalFinancialIncome: number;
    totalFinancialExpense: number;
    financialResult: number;
    profitBeforeTax: number;
    totalIncomeTax: number;
    netProfit: number;
  };
  unclassified: StatementLineType[];
  hasData: boolean;
};

export type BalanceSheetResponseType = {
  dateAs: string;
  fiscalYearStart: string;
  sections: Record<string, StatementSectionType>;
  netResult: number;
  totals: {
    totalAsset: number;
    totalLiability: number;
    totalEquity: number;
    totalLiabilityEquity: number;
    difference: number;
  };
  balanced: boolean;
  hasData: boolean;
};

export type PartyAttendanceType = {
  idassist: number;
  assisttype: ClockType;
  assistattendance: string;
  assistworkdate: string;
  assistidparty: number;
  assistdate: string;
  assistnotes: string;
  assistiduser: number;
  assiststatus: number;
  assistcreatedat: string;
  assistsessionuuid: string | null;
  assistlatitude: number | null;
  assistlongitude: number | null;
};

export type HelpTicketType = {
  idht: number;
  idkmn: number;
  title: string;
  description: string;
  type: string;
  status: number;
  statusname: string;
  iduser: number;
  username: string;
  createdat: string;
  datestarted: string;
  datefinished: string;
};

// KmnListType unifica KMNLIST (sams) y KmnListType (frontend) — estructura idéntica
export type KmnListType = {
  idkmn: number;
  kmnuser: string;
  mail: string;
  vpsdir: string;
  createdat: string;
  status: number;
  bills: {
    idbill: number;
    docnumber: string;
    docdate: string;
    duedate: string;
    status: number;
    total: number;
    totaldue: number;
    obs: string;
  }[];
};

// ─────────────────────────────────────────────────────────────────────────────
// ERP — tipos del frontend (apesadmin-frontend/src/types/types.ts)
// ─────────────────────────────────────────────────────────────────────────────

export type AccountMovementType = {
  idmovement: number;
  idaccount: number;
  accountname: string;
  accountbank: string;
  idcmp?: number;
  type: string;
  doctype: string;
  concept: string;
  reference: string;
  class: string;
  subclass: string;
  amount: string;
  currency: string;
  tc: string;
  date: string;
  createdat: string;
  iddoc: number;
  iduser: number;
  username?: string;
  status: number;
  consec: string;
  cancelusername?: string;
  canceldate?: string;
  cancelobs?: string;
};

export type ActionFieldType = {
  key: string;
  type: "scope-select";
};

export type AddressType = {
  idaddress: number;
  addresstype: string;
  addressowner: number;
  addressname: string;
  address: string;
  cp: string;
  latlong: string;
};

export type APITokenType = {
  idapi?: number;
  apicode?: string;
  apiname?: string;
  apitoken?: string;
  apirefreshtoken?: string;
  apiuserid?: string;
  idcmp?: number | null;
  idwh?: number | null;
  idapit?: number;
  awsaccesskey?: string;
  awssecretkey?: string;
  sellerid?: string;
  marketplaceid?: string;
  region?: string;
};

export type ApisType = {
  id: number;
  code: string;
  name: string;
  description?: string;
  status: number;
};

export type AttachedFileType = {
  file: any;
  previewUrl: string;
  type: "image" | "pdf" | "other";
  expiration?: string;
};

export type BankAccountType = {
  idaccount: number;
  idcmp: number;
  accountname: string;
  accountbank: string;
  account: string;
  accountcode: string;
  accoundcard: string;
  accountowner: string;
  accounttype: string;
  accountcolor: string;
  accountcurrency: string;
  accountcurrentamount: number;
  accountstatus: number;
  accountclassification?: string;
  accountusers?: number[];
};

export type CalendarEventType = {
  idcaleve: number;
  name: string;
  code: string;
  color: string;
  isvisible: number;
};

export type AttendanceScheduleType = {
  idsched: number;
  name: string;
  idcmp: number;
  cmpname?: string;
  entrytime: string; // "09:00:00"
  exittime: string;
  breakminutes: number;
  workdays: number[]; // 0=domingo..6=sábado (Date.getDay())
  notes: string;
  status: number;
};

export type PartyScheduleType = {
  idpsched: number;
  idparty: number;
  partyname?: string;
  idsched: number;
  schedname?: string;
  entrytime?: string;
  exittime?: string;
  workdays?: number[];
  datefrom: string;
  dateto: string | null;
  status: number;
};

export type PartyPriceListType = {
  idpartypl: number;
  idparty: number;
  pricelist: number;
  pricelistname?: string;
  idprod: number;
  prodcode?: string;
  prodname?: string;
  idfam: number;
  famname?: string;
  idgru: number;
  gruname?: string;
  idsubgru: number;
  subgruname?: string;
  clas: string;
  subclas: string;
};

export type AttendancePolicyType = {
  idpol: number;
  name: string;
  idsched: number;
  schedname?: string;
  tolerance: number;
  latethreshold: number;
  absentthreshold: number;
  earlyleavethreshold: number;
  maxbreakminutes: number;
  expectedhours: number;
  overtimeafter: number;
  status: number;
};

export type AttendanceRecordType = {
  idassist: number;
  type: string; // in | break_start | break_end | out
  workdate: string;
  idparty: number;
  partyname?: string;
  date: string | null;
  notes: string;
  source: string; // widget | manual | import
  externalcode: string;
  latitude: number | null;
  longitude: number | null;
  status: number;
};

export type AttendanceIncidenceType = {
  idinc: number;
  idparty: number;
  partyname?: string;
  workdate: string;
  type: string;
  origtype: string;
  justified: boolean;
  origin: string;
  idassist: number;
  idsched: number;
  idreq: number;
  minutes: number;
  notes: string;
  status: number;
  createdat: string;
};

export type AttendanceImportType = {
  idaimp: number;
  filename: string;
  totalrows: number;
  okrows: number;
  duplicaterows: number;
  errorrows: number;
  unmatchedrows: number;
  status: number;
  createdat: string;
};

export type AttendanceImportRowType = {
  idaimprow: number;
  idimport: number;
  rownumber: number;
  raw: Record<string, any>;
  externalcode: string;
  idparty: number;
  partyname?: string;
  idassist: number;
  status: string;
  errormsg: string;
};

export type AttendanceRequestType = {
  idreq: number;
  type: string;
  idparty: number;
  partyname?: string;
  status: string;
  payload: Record<string, any>;
  comments: string;
  requestedby: number;
  requestedbyname?: string;
  resolvedby: number;
  resolvedbyname?: string;
  requestedat: string;
  resolvedat: string | null;
};

export type AttendanceRequestHistoryType = {
  idreqhist: number;
  idreq: number;
  fromstatus: string;
  tostatus: string;
  iduser: number;
  username?: string;
  notes: string;
  createdat: string;
};

export type AttendanceVacationBalanceType = {
  idvacbal: number;
  idparty: number;
  partyname?: string;
  year: number;
  daysavailable: number;
  daysused: number;
  daysremaining: number;
  notes: string;
};

export type AttendanceCalendarDayType = {
  idcalday: number;
  idcmp: number;
  cmpname?: string;
  date: string;
  type: string;
  name: string;
  status: number;
};

export type PrepayrollPeriodType = {
  idpp: number;
  type: string;
  idcmp: number;
  cmpname?: string;
  datefrom: string;
  dateto: string;
  status: string;
  notes: string;
  createdat: string;
  closedat: string | null;
  closedby: number;
  closedbyname?: string;
};

export type PrepayrollPeriodDetailType = {
  idppd: number;
  idpp: number;
  idparty: number;
  partyname?: string;
  partycode?: string;
  expecteddays: number;
  workeddays: number;
  justifiedabsencedays: number;
  unjustifiedabsencedays: number;
  latecount: number;
  lateminutes: number;
  earlyleavecount: number;
  permissionwithpaydays: number;
  permissionwithoutpaydays: number;
  vacationdays: number;
  disabilitydays: number;
  overtimeminutes: number;
  adjustedfields: string[];
  calculatedat: string;
};

export type PrepayrollPeriodAdjustmentType = {
  idppadj: number;
  idppd: number;
  field: string;
  oldvalue: number;
  newvalue: number;
  reason: string;
  iduser: number;
  username?: string;
  createdat: string;
};

export type PrepayrollPeriodHistoryType = {
  idpphist: number;
  idpp: number;
  fromstatus: string;
  tostatus: string;
  iduser: number;
  username?: string;
  notes: string;
  createdat: string;
};

export type PrepayrollPeriodExceptionType = {
  idppexc: number;
  idpp: number;
  idparty: number | null;
  partyname?: string;
  type: string;
  detail: string;
};

export type CalendarType = {
  idcal: number;
  title: string;
  description: string;
  startdate: string;
  enddate: string;
  allday: boolean;
  typedoc: string;
  clas: string;
  iddoc: number;
  notes: string;
  color: string;
  status: number;
  statusname: string;
  isvisible: number;
};

export type CategoryType = {
  idcat: number;
  name_cat: string;
  description_cat: string;
  thumbnail_cat: string;
};

export type CicleCountingLogType = {
  idinvcdlog: number;
  idprod: number;
  prodcode: string;
  prodname: string;
  idunit: number;
  unitname: string;
  qtyoriginal: number;
  qtycounted: number;
  createdat: string;
};

export type CicleCountingType = {
  idinvc: number;
  idcmp: number;
  cmpname: string;
  idwh: number;
  whname: string;
  idwhloc: number;
  whlocname: string;
  iduser: number;
  status: number;
  statusname: string;
  createdat: string;
};

export type BusinessType = {
  idbus: number;
  busname: string;
  buscolor: string;
  /** Submenús (idmm2) que no se muestran al ver este negocio. */
  hiddenmenus: number[];
  companies: { idcmp: number; cmpname: string }[];
};

/** Conexión que agrega pantallas propias y la empresa y negocio a los que pertenece. */
export type SystemExtensionType = {
  code: string;
  idcmp: number;
  idbus: number;
};

export type CompanyType = {
  idcmp: number;
  cmpname: string;
  cmpidbus?: number;
  cmptruename: string;
  cmprfc: string;
  cmpaddress: string;
  cmpcp: string;
  cmprf: number;
  cmptel: string;
  cmpemail: string;
  cmpsatcode: string;
  cmplogourl: string;
  cmplogotipourl: string;
  cmpiconourl: string;
  cmpsatkeyurl: string;
  cmpsatcerurl: string;
  cmpfielcerurl?: string;
  cmpfielkeyurl?: string;
  cmphasfielpass?: number;
  cmpdefaultcurrency: string;
  cmpsatdownload?: number;
  cmpsatdownloadfrom?: string;
};

export type SatDirectionType = "received" | "issued";

export type SatRequestType = {
  idsatd: number;
  idcmp: number;
  cmpname: string;
  direction: SatDirectionType;
  from: string;
  to: string;
  state: string;
  message: string;
  cfdicount: number;
  imported: number;
  automatic: boolean;
  createdat: string;
  checkedat: string;
};

export type SatCompanyStatusType = {
  idcmp: number;
  cmpname: string;
  cmprfc: string;
  enabled: boolean;
  fromdate: string;
  syncedto: string;
  fielproblem: string;
  fielrfc: string;
  fielexpires: string;
  lastreceived: SatRequestType | null;
  lastissued: SatRequestType | null;
  newreceived: number;
  notinerp: number;
  cancelled: number;
};

export type SatCfdiType = {
  idscf: number;
  idcmp: number;
  cmpname: string;
  direction: SatDirectionType;
  uuid: string;
  cfditype: string;
  serie: string;
  folio: string;
  issuerrfc: string;
  issuername: string;
  receiverrfc: string;
  receivername: string;
  idparty: number;
  partycode: string;
  partyname: string;
  cfdidate: string;
  currency: string;
  subtotal: number;
  taxes: number;
  ret: number;
  total: number;
  paymethod: string;
  payform: string;
  satstatus: string;
  cancelledat: string;
  state: string;
  idpo: number;
  podocnumber: string;
  potype: number;
  idcfdi: number;
  cfdidoctype: string;
  cfdiiddoc: number;
  erpcancelstatus: string;
  possibledup: boolean;
};

export type SatCfdiCandidateType = {
  idpo: number;
  podocnumber: string;
  potype: number;
  podocdate: string;
  pototal: number;
  pocurrency: string;
  suppname: string;
};

export type CompanyTaxType = {
  idtax: number;
  idcmp: number;
  cmpname: string;
  code: string;
  name: string;
  value: number | null;
  clas: string;
  order: number;
  status: number;
};

export type ConceptFieldsType = {
  idcfield: number;
  iskey: number;
  isviewable: number;
  isname: number;
  cfieldtype: string;
  cfieldcode: string;
  cfieldname: string;
  cfieldcols: number;
  cfieldorder: number;
  cfieldstatus: number;
  rowstart: boolean;
  options: {
    idcfieldo: number;
    code: string;
    name: string;
    order: number;
    status: number;
  }[];
};

export type ConceptFieldsValuesType = {
  idcfv: number;
  idconcept: number;
  fieldcode: string;
  fieldname: string;
  fvalue: string;
  fexpiration?: string;
};

export type ConceptType = {
  idconcept: number;
  conceptidkmn: number;
  concepttype: string;
  conceptclas: string;
  conceptcode: string;
  conceptname: string;
  conceptkey: string;
  conceptunit: string;
  conceptstatus: number;
  conceptstatusname: string;
  conceptconfig?: ConceptEntityConfigType;
  fields: ConceptFieldsType[];
};

// Configuración de un concepto clas_concept = "entity" (una pestaña de
// entidades relacionadas en el formulario de parties: Mascotas, Vehículos…).
export type ConceptEntityConfigType = {
  roles: string[];
  singular: string;
  linkRoles: string[];
  multiOwner: boolean;
  inOrders: boolean;
};

export type PartyEntityOwnerType = {
  idparty: number;
  partyname: string;
  partycode: string;
  role: string;
};

export type PartyEntityFieldType = {
  idconcept: number;
  fieldcode: string;
  fieldname?: string;
  fvalue: string;
  fexpiration?: string;
};

// Una entidad (Max, el Jetta…) vista desde una party: identity es la entidad,
// idpentl el vínculo con esta party. linkstatus = 0 cierra el vínculo al
// guardar; dirty indica que hay que reescribir sus valores.
export type PartyEntityType = {
  identity: number;
  uuid?: string;
  idconcept: number;
  name: string;
  status?: number;
  createdat?: string;
  fields: PartyEntityFieldType[];
  owners: PartyEntityOwnerType[];
  idpentl: number;
  role: string;
  isprimary: number;
  linkstatus: number;
  dirty?: boolean;
};

export type ConnectionStatusType = "connected" | "server-down" | "offline";

export type ConvertionFactorType = {
  idfactor: number;
  factorprod: number;
  factorprodname: string;
  factorunit1: number;
  factorunit1name: string;
  factorunit2: number;
  factorunit2name: string;
  factor: number;
};

export type DashboardConfigType = {
  order?: number;
  posX?: number;
  posY?: number;
  sizeX?: number;
  sizeY?: number;
  visible?: boolean;
};

export type DashboardWidgetType = {
  i: string;
  dbId?: number;
  type:
    | "welcome"
    | "quickActions"
    | "kpiGroup"
    | "report"
    | "attendance"
    | "myTickets"
    | "myActivities"
    | "myGoals"
    | "businessReview"
    | "analysis";
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  visible: boolean;
  reportId?: number;
  moduleRoute?: string;
  config?: {
    chartIndex?: number;
    filters?: Record<string, any>;
  };
};

export type StaticEntryType = {
  kind: "static";
  type: string;
  title: string;
  desc: string;
  category: string;
  icon: any;
  color: string;
};

export type ReportEntryType = {
  kind: "report";
  reportId: number;
  title: string;
  category: string;
  icon: any;
  color: string;
  instanceCount: number;
  anyVisible: boolean;
};

export type CatalogEntryType = StaticEntryType | ReportEntryType;

export type DashboardWidgetInstanceType = {
  iddashwidget: number;
  widgettype: string;
  idtarget: number;
  config: Record<string, any>;
  orderpos: number;
  isvisible: number;
};

export type StaticWidgetType = {
  kind: "static";
  type: DashboardWidgetType["type"];
  title: string;
  desc: string;
  category: string;
  icon: { prefix: any; iconName: any };
  color: string;
};

export type ReportWidgetType = {
  kind: "report";
  widgetId: string;
  title: string;
  category: string;
  icon: { prefix: any; iconName: any };
  color: string;
};

export type CatalogWidgetEntryType = StaticWidgetType | ReportWidgetType;

export type DepartmentType = {
  idept: number;
  idcmp: number;
  cmpname?: string;
  deptname: string;
};

export type ExamQuestionType = {
  idexq: number;
  qrytitle: string;
  qrydescription: string;
  qrytype: string;
  qrytime: number;
  qryvalue: number;
  qryfiles: string | any;
  options: any[];
  answered: number | null;
  answers: any[];
};

export type ExamAvailabilityType = "upcoming" | "open" | "closed";

export type ExamGradeType = {
  total: number;
  answered: number;
  correct: number;
  score: number;
  maxscore: number;
  percentage: number;
  finished: boolean;
};

export type ExamType = {
  iduser?: number;
  username?: string;
  result?: string;
  availability?: ExamAvailabilityType;
  grade?: ExamGradeType;
  userstartdate?: string | null;
  idex: number;
  name: string;
  description: string;
  thumbnail: string;
  startdate: string;
  enddate: string;
  status: number;
  createdat: string;
  questions: ExamQuestionType[];
};

export type ExpenseType = {
  idex: number;
  extype: string;
  excategory: number;
  excategoryname: string;
  exdocumentcode: string;
  exdocumentnumber: string;
  exsupplier: number;
  exsuppliername: string;
  exconcept: number;
  exconceptname: string;
  exticket: string;
  exlocation: string;
  expaymentmethod: string;
  exdate: string;
  extotal: number;
  exnewobs: string;
  exstatus: number;
  exstatusname: string;
  exiduser: number;
  exusername: string;
  excreatedat: string;
  extaxes: TaxType[];
};

export type PosSessionCashType = {
  idposcash: number;
  idpos: number;
  cashtype: string;
  denomination: number;
  quantity: number;
  total: number;
  date: string;
};

export type POSWithdrawalType = {
  idposwd: number;
  idpos: number;
  amount: number;
  obs: string;
  status: number;
  iduser: number;
  cashiername: string;
  idreceiver: number;
  receivername: string;
  idaccount: number;
  accountname: string;
  idcmp?: number;
  cmpname?: string;
  idvalidator: number;
  validatorname: string;
  createdat: string;
  validatedat: string;
  canceledat: string;
};

export type ExternalUrlsType = {
  ideurl: number;
  type: string;
  contactinitialtype: number;
  code: string;
  name: string;
  description: string;
  forms: number[];
  expiration: string;
  expirationselect: number;
  origin: string;
  pricelist: number;
  phoneconfirmation: number;
  phoneconfirmationsave: number;
  url: string;
  createdat: string;
  finalmessage: string;
  company: number;
  role: string;
  showcalendar: boolean;
  showinportal?: boolean;
  agent?: number;
  domain?: string;
  domainstatus?: string;
};

export type FormDomainType = {
  id: string;
  hostname: string;
  kind: string;
  status: "pending_verification" | "verified" | "active" | "failed";
  sslStatus: string;
  lastError: string | null;
  instructions: {
    verification: { type: string; name: string; value: string } | null;
    routing: { type: string; name: string; value: string; note?: string }[];
  } | null;
};

export type FormDomainStateType = {
  domain: FormDomainType | null;
  url: string;
  genericUrl: string;
};

export type FamiliesType = {
  idfam: number;
  famname: string;
  famstatus: number;
  famstatusname: string;
};

export type GoodsReceiptDetailType = {
  idgrd: number;
  idprod: number;
  prodcode: string;
  prodname: string;
  idunit: number;
  unitname: string;
  orgquantity: number;
  finalquantity: number;
  grdisnew: number;
  prodbatch: number;
  prodexpiration: number;
  idbatch: number;
  batchname: string;
  expirationdate: string;
  grdstatus: number;
  grdstatusname: string;
};

export type GoodsReceiptType = {
  idgr: number;
  grtype: string;
  grtypename: string;
  idcmp: number;
  cmpname: string;
  griddoc: number;
  grdocname: string;
  gridorigin: number;
  groriginname: string;
  idwhdestination: number;
  whnamedestination: string;
  grdatearrival: string;
  grobsnew: string;
  grobsreceipt: string;
  griduserreceipt: number;
  grusernamereceipt: number;
  grstatus: number;
  grstatusname: string;
  grdetail: GoodsReceiptDetailType[];
};

export type GroupsType = {
  idgru: number;
  gruname: string;
  grustatus: number;
  grustatusname: string;
};

export type HubAdminType = {
  idhub: number;
  hubname: string;
  hubdescription: string;
  hubthumnail: string;
  hubcontent: HubContentType[];
  hubprice: number;
};

export type HubContentType = {
  idhubcontent: number;
  cname: string;
  cdescription: string;
  ctags: string[];
  ctype: string;
  cthumbnail: string;
  cfile: string;
  corder: number;
  cstatus: number;
};

export type HubType = {
  idhub: number;
  clas_hub: number;
  name_cat: string;
  name_hub: string;
  tagsString: string;
  tags_hub: string[];
  description_hub: string;
  filename_hub: string;
  size_hub: number;
  createdat_hub: string;
  status_hub: string;
  videoUrl: string;
  thumbnailUrl: string;
};

export type InventoryMovsType = {
  idmov: number;
  movdirection: string;
  idprod: number;
  prodname: string;
  idunit: number;
  unitname: string;
  idwh: number;
  whname: string;
  idcmp: number;
  cmpname: string;
  prodbatch: string;
  idbatch: number;
  batchname: string;
  prodexpiration: number;
  batchexpirationdate: string;
  batchorgquantity: number;
  movquantity: number;
  movconsec: string;
  movdate: string;
  movtype: number;
  movtypename: string;
  movref: string;
  movtypedoc: string;
  moviddoc: number;
  movdocname: string;
};

export type InventoryType = {
  idinv: number;
  idprod: number;
  prodcode: string;
  prodname: string;
  idunit: number;
  unitname: string;
  idwh: number;
  whname: string;
  idloc?: number;
  locname?: string;
  idparty?: number;
  partyname?: string;
  idcmp: number;
  cmpname: string;
  prodbatch: number;
  idbatch: number;
  batchname: string;
  packingname?: string;
  prodexpiration: number;
  batchexpirationdate: string;
  batchorgquantity: number;
  invquantity: number;
  invstatus: number;
  statusname: string;
};

export type PackingBatchType = {
  idbatch: number;
  packingname: string;
  parentname: string;
};

export type KpiItemType = {
  icon: any;
  labelKey: string;
  value: string;
  trend: string;
  trendUp: boolean;
  color: string;
};

export type LogisticsRoutesType = {
  idroute: number;
  routecode: string;
  routenumber: number;
  routedate: string;
  routeidwh: number;
  routewhname: string;
  routewhcolor: string;
  routestatus: number;
  routestatusname: string;
  operators: {
    idrop: number;
    iduser: number;
    username: string;
    role: string;
  }[];
  stops: {
    idrst: number;
    idcmp: number;
    cmpname: string;
    idwh: number;
    iddoc: number;
    doccode: string;
    docnumber: number;
    typedoc: string;
    idcmerdoc: number;
    cmernamedoc: string;
    createdby: string;
    address: string;
    totaldoc: number;
    totalduedoc: number;
    saleid: number | null;
    salefolio: string | null;
    saletotal: number | null;
    payform: string | null;
    payformname: string | null;
    time: string;
    duration: number;
    lat: number;
    long: number;
    stopstatus: number;
    stopstatusname: string;
    notes: string;
    proditems: { prodname: string; quantity: number; produnitname: string }[];
    orfields: ConceptFieldsValuesType[];
    restaurant?: {
      number: number;
      service: RestaurantServiceType;
      name: string;
      phone: string;
      references: string;
      paywith: number;
      payform: string;
      charged: boolean;
      status: RestaurantOrderStatusType;
    } | null;
  }[];
  finished: boolean;
};

/**
 * Cara publica de una cuenta de correo. `mailpassword` y `smtppassword` son de
 * solo escritura (formulario -> servidor); el servidor nunca los devuelve, para
 * eso estan `haspassword` / `hassmtppassword`.
 */
export type MailConfigType = {
  idmail: number;
  mailname: string;
  mailstring: string;
  mailsupplier?: string;
  mailuser?: string | null;
  fromname?: string;
  color?: string;
  /** HTML que se agrega al redactar desde este buzón. */
  signature?: string;
  imaphost?: string;
  imapport?: number;
  imapsecurity?: MailSecurityType;
  smtphost?: string;
  smtpport?: number;
  smtpsecurity?: MailSecurityType;
  smtpuser?: string;
  allowinvalidcert?: 0 | 1;
  haspassword?: 0 | 1;
  hassmtppassword?: 0 | 1;
  hastoken?: 0 | 1;
  hasaccess?: 0 | 1;
  canmanage?: 0 | 1;
  mailusers?: number[];
  mailpassword?: string | null;
  smtppassword?: string | null;
  lastcheck?: string | null;
  lasterror?: string;
  /** 1 = sus correos con clientes se registran en el CRM. */
  crmsync?: 0 | 1;
  crmsyncerror?: string;
  status?: number;
  createdAt?: string | null;
};

export type MailFolderType =
  | "INBOX"
  | "SENT"
  | "DRAFTS"
  | "TRASH"
  | "SPAM"
  | "ARCHIVE";

export type MailSecurityType = "ssl" | "starttls" | "none";

export type MailSupplierMetaType = { label: string; color: string };

export type MailAttachmentMetaType = {
  filename: string;
  mimeType: string;
  size: number;
  attachmentId: string;
};

export type MailMessageType = {
  /** Id del proveedor: gmail `messageId` | imap `uidValidity.uid`. */
  id: string;
  /** Cabecera RFC `Message-ID`, la que enhebra una respuesta. */
  messageId?: string;
  references?: string[];
  from: string;
  to: string;
  cc?: string;
  subject: string;
  snippet: string;
  body: string;
  htmlBody?: string;
  date: string;
  labelIds: string[];
  attachments: MailAttachmentMetaType[];
  blockedImages?: number;
};

export type MailInboxAccountType = MailConfigType & { color: string };

export type MailInboxMessageType = MailMessageType & { idmail: number };

export type MailInboxPageType = {
  emails: MailInboxMessageType[];
  cursor: string | null;
};

export type MailInboxPageTargetType = { idmail: number; cursor: string | null };

export type MailListResultType = {
  emails: MailMessageType[];
  nextPageToken: string | null;
  total: number;
};

export type MailSearchCriteriaType = {
  text?: string;
  from?: string;
  subject?: string;
  unreadOnly?: boolean;
  since?: string;
};

export type MailSendOptionsType = {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  text?: string;
  /** Versión HTML; `text` viaja como alternativa en texto plano. */
  html?: string;
  attachments?: Array<{
    filename: string;
    contentBase64: string;
    contentType?: string;
  }>;
  inReplyTo?: string;
  references?: string[];
};

/** company: la ve todo el equipo; personal: solo quien la creó. */
export type MailTemplateScopeType = "company" | "personal";

/** rich: hecha con el editor visual; html: importada (se conserva tal cual). */
export type MailTemplateFormatType = "rich" | "html";

export type MailTemplateType = {
  idtemplate: number;
  name: string;
  subject: string;
  body: string;
  format: MailTemplateFormatType;
  scope: MailTemplateScopeType;
  iduser: number;
  username: string;
  isOwner: boolean;
  updatedat?: string;
};

export type MailChannelTestType = { ok: boolean; errorKey?: string };

/** Que canales prueba /mail/test-connection. */
export type MailTestChannelType = "imap" | "smtp" | "both";

export type MailTestResultType = {
  ok: boolean;
  imap: MailChannelTestType;
  smtp: MailChannelTestType;
};

export type MailErrorKeyType =
  | "mailErrAuth"
  | "mailErrDisabled"
  | "mailErrHost"
  | "mailErrSender"
  | "mailErrTls"
  | "mailErrTimeout"
  | "mailErrUnknown";

export type MailAttachmentDataType = {
  filename: string;
  mimeType: string;
  size: number;
  data: string;
};

export type MailMessageRefType = {
  id: string;
  folder?: MailFolderType;
};

export type MailAttachmentRefType = MailMessageRefType & {
  attachmentId: string;
};

export type MailListOptionsType = {
  folder?: MailFolderType;
  maxResults?: number;
  cursor?: string | null;
  criteria?: MailSearchCriteriaType;
};

/** Textos ya traducidos que el servicio de correo necesita para lanzar errores. */
export type MailMessagesType = {
  invalidHost: string;
  notFound: string;
  folderChanged: string;
  timeout: string;
  attachmentTooLarge: string;
  bodyTooLarge: string;
  invalidAttachment: string;
  invalidRecipient: string;
  tooManyRecipients: string;
  sendNotSupported: string;
  unsupportedSupplier: string;
};

/** Contrato comun de Gmail, Outlook e IMAP. Lo cumple lo que devuelve getMailProvider(). */
export type MailProviderType = {
  kind: "gmail" | "outlook" | "imap";
  list: (opts: MailListOptionsType) => Promise<MailListResultType>;
  detail: (opts: MailMessageRefType) => Promise<MailMessageType>;
  send: (
    opts: MailSendOptionsType,
  ) => Promise<{ messageId: string; rfcMessageId?: string }>;
  markRead: (opts: MailMessageRefType) => Promise<void>;
  markUnread: (opts: MailMessageRefType) => Promise<void>;
  trash: (opts: MailMessageRefType) => Promise<void>;
  attachment: (opts: MailAttachmentRefType) => Promise<MailAttachmentDataType>;
  folders: () => Promise<MailFolderType[]>;
  testConnection: (opts?: {
    channel?: MailTestChannelType;
  }) => Promise<MailTestResultType>;
};

/** Solo backend: lleva credenciales descifradas. Nunca serializar al cliente. */
export type MailAccountEndpointType = {
  host: string;
  port: number;
  security: MailSecurityType;
  user: string;
  pass: string;
  allowInvalidCert: boolean;
};

/** Solo backend: lleva credenciales descifradas. Nunca serializar al cliente. */
export type MailAccountType = {
  idmail: number;
  displayName: string;
  fromName: string;
  address: string;
  supplier: string;
  imap: MailAccountEndpointType;
  smtp: MailAccountEndpointType;
  token: string;
};

export type MailAccountRowType = {
  idmail: number;
  name_mail: string;
  mail_mail: string;
  supplier_mail: string;
  user_mail: string;
  pass_mail: string;
  token_mail: string;
  status_mail: number;
  [key: string]: any;
};

export type ManufactureDetType = {
  idmand: number;
  title: string;
  description: string;
  type: number;
  doctype: number;
  iddoc: number;
  startdate: string;
  enddate: string;
  order: number;
  status: number;
  statusname: string;
  status2: number;
  status2name: string;
  /** Etapa de producción del paso; 0 = sin etapa. */
  idmst?: number;
  iduser?: number;
};

export type ManufactureType = {
  idman: number;
  doccode: string;
  docnumber: number;
  type: number;
  startdate: string;
  duedate: string;
  enddate: string;
  idcmp: number;
  cmpname: string;
  idwh: number;
  whname: string;
  manstatus: number;
  manstatusname: string;
  createdat: string;
  detail: ManufactureDetType[];
  /** Pedido o ticket de origen; 0 = OP para existencias. */
  idor?: number;
  orfolio?: string;
  deliveredat?: string | null;
};

/** Cuándo entra una etapa a una OP que viene de una venta. */
export type ProductionStageAppliesType =
  | "always"
  | "cut"
  | "edge"
  | "miter"
  | "route";

export type ProductionStageType = {
  idmst: number;
  name: string;
  /** Nombre que ve el carpintero en Veta; vacío = el mismo nombre. */
  publicname: string;
  public: boolean;
  applies: ProductionStageAppliesType;
  color: string;
  order: number;
};

/** off = no se envía nada; manual = lo decide el cajero o usuario; auto = todo se envía. */
export type ProductionSendModeType = "off" | "manual" | "auto";

export type ProductionCutSummaryType = {
  pieces: number;
  materials: {
    idprod: number;
    code: string;
    name: string;
    pieces: number;
    sheets: number;
  }[];
  edges: { idprod: number; code: string; name: string; meters: number }[];
  miterMeters: number;
  /** Avance de la etapa de corte: hojas cortadas de la orden. */
  cutSheets?: { done: number; total: number };
  /** Avance de la etapa de enchapado: piezas por cubrecanto ya pegadas. */
  edged?: { done: number; total: number };
};

export type ProductionBoardCardType = {
  idman: number;
  folio: string;
  idor: number;
  orfolio: string;
  customer: string;
  project: string;
  notes: string;
  whname: string;
  /** Fecha del pedido de origen (YYYY-MM-DD). */
  date: string;
  /** Paso actual; null = ya terminó todos (lista para entregar). */
  step: {
    idmand: number;
    idmst: number;
    title: string;
    since: string;
  } | null;
  /** Último paso terminado ('' = ninguno): se puede regresar a él. */
  prevstep: string;
  products: {
    prodcode: string;
    prodname: string;
    unit: string;
    quantity: number;
  }[];
  cuts: ProductionCutSummaryType | null;
  /** Cuándo quedó lista para entregar. */
  readyat?: string;
};

export type ProductionBoardType = {
  now: string;
  stages: ProductionStageType[];
  cards: ProductionBoardCardType[];
};

/** pieces = plan que pagó el cliente (el sobrante es suyo); modules = piezas de módulos (el sobrante es del taller). */
export type CutSheetSourceType = "pieces" | "modules";

/** Hoja por cortar. `placements[].piece` y `steps[].piece` apuntan a `CutJobType.pieces`. */
export type CutJobSheetType = VetaCutSheetType & {
  id: number;
  materialId: number;
  source: CutSheetSourceType;
  /** Número de la primera hoja del grupo dentro de su tablero. */
  number: number;
  /** Cuántas de las `count` hojas ya se cortaron. */
  done: number;
  length: number;
  width: number;
  settings: VetaCutSettingsType;
};

/** Piezas iguales que llevan el mismo cubrecanto. */
export type CutJobEdgeType = {
  id: number;
  /** Posición en `CutJobType.pieces`. */
  piece: number;
  edgeId: number;
  quantity: number;
  done: number;
};

export type ProductionStepRefType = {
  idmand: number;
  idmst: number;
  title: string;
  applies: ProductionStageAppliesType;
  since: string;
};

export type CutJobType = {
  idman: number;
  folio: string;
  idor: number;
  orfolio: string;
  customer: string;
  project: string;
  /** Fecha del pedido (YYYY-MM-DD). */
  date: string;
  step: ProductionStepRefType | null;
  materials: VetaOrderMaterialType[];
  edges: VetaEdgeRefType[];
  modules: VetaOrderModuleRefType[];
  /** Despiece completo; el número de pieza es su posición + 1. */
  pieces: VetaPieceType[];
  sheets: CutJobSheetType[];
  /** Piezas que no caben en el tablero o quedaron fuera del acomodo. */
  unplaced: { piece: number; quantity: number }[];
  edging: CutJobEdgeType[];
  parts: VetaOrderPartType[];
  /** Partidas del pedido, para surtir también hojas completas y cubrecanto suelto. */
  lines: {
    code: string;
    name: string;
    unit: string;
    quantity: number;
    note: string;
  }[];
};

export type CutQueueSheetType = {
  id: number;
  materialId: number;
  source: CutSheetSourceType;
  number: number;
  count: number;
  done: number;
  pieces: number;
  cuts?: number;
};

export type CutQueueOrderType = {
  idman: number;
  folio: string;
  orfolio: string;
  customer: string;
  project: string;
  step: ProductionStepRefType;
  sheets: CutQueueSheetType[];
  /** Piezas por cubrecanto: hechas y totales. */
  edged: { done: number; total: number };
};

/** Pedidos en etapa de corte, enchapado o 45°, del más antiguo al más nuevo. */
export type CutQueueType = {
  now: string;
  materials: VetaOrderMaterialType[];
  orders: CutQueueOrderType[];
};

/** Avance de producción de un pedido o ticket. */
export type OrderProductionType = {
  idman: number;
  folio: string;
  /** Etapa actual; vacío si ya está lista. */
  stage: string;
  ready: boolean;
  delivered: boolean;
};

export type MenuItemType = {
  idmm: number;
  name_mm: string;
  link_mm: string;
  order_mm: number;
  fa_mm: string;
  type_mm: number;
  subMenus?: SubMenuItemType[];
};

export type MinMaxType = {
  idprod: number;
  minqty: number;
  maxqty: number;
};

export type ModalSizesType = "sm" | "m" | "lg" | "xl" | "fullscreen";

export type NotificationType = {
  idnot: number;
  idmm2: number;
  iduser: number;
  title: string;
  message: string;
  date: string;
  severity: "info" | "success" | "warning" | "danger";
  type: string;
  status: number;
  createdby: number;
  createdbyName: string;
  deletedat: string;
  createdat: string;
  url: string;
};

export type OptionType = { label: string; value: string };

export type OrderDetailType = {
  idord: number;
  idor: number;
  idprod: number;
  prodcode: string;
  prodname: string;
  produnit: number;
  produnitname: string;
  taxes: TaxType[];
  quantity: number;
  quantityassorted?: number;
  /** Cantidad ya convertida a un documento posterior (venta parcial). */
  quantitysold?: number;
  price: number;
  pricelist?: number;
  subtotal: number;
  /** Descuento de la partida completa, en importe. */
  discount?: number;
  total: number;
  obsRow?: string;
  section?: string;
  /** Sólo vienen cuando se pide get-orders con withlocations. */
  prodgroupname?: string;
  prodlocations?: ProductLocationType[];
  /** 1 = el producto se controla por lote. */
  prodbatch?: number;
  /** Lote a descontar cuando la venta saca existencias al guardarse. */
  idbatch?: number;
  batchname?: string;
  /** parties_entities.idpent de la partida (mascota, vehículo…); 0 = ninguna. */
  identity?: number;
  /** Nombre de la entidad al momento de leer la orden. */
  entityname?: string;
};

export type OrderLogType = {
  idhistory: number;
  idstage: number;
  stageName: string;
  stageColor: string;
  date: string;
  user: string;
  comments: string;
  action: "forward" | "backward" | "created";
  event: null;
};

export type OrderMovementType = {
  iddetdoc: number;
  idmaindoc: number;
  ormovtype: string;
  ormovtypename: string;
  ormovnumber: string;
  ormovreference: string;
  ormovdate: string;
  ormovpayform: string;
  ormovcurrency: string;
  ormovexchangerate: number;
  ormovtotal: number;
  ormovtotalpayment: number;
  ormovstatus: number;
  ormovstatusname?: string;
  ormovobs: string;
  ormovcreatedat?: string;
  ormovuser?: string;
  ormovidcfdi?: number;
  ormovxmlurl?: string;
};

export type OrderFiscalStatus =
  | "na"
  | "unbilled"
  | "stamped"
  | "billedin"
  | "cancelled"
  | "cancelpending"
  | "cancelrejected"
  | "cancelactive";

export type OrderType = {
  idor: number;
  ortype: number;
  typename: string;
  doccode: string;
  ordocnumber: string;
  ordocnumber2: string;
  orplatformid?: string;
  orplatformrefs?: string;
  ororigin?: string;
  idcmer: number;
  cmercode: string;
  cmername: string;
  cmercreatedat?: string;
  cmertel?: string;
  cmercreditdays?: number;
  cmercreditlimit?: number;
  oraddress: number;
  oraddressname: string;
  oraccount: number;
  oraccountname: string;
  orproject: number;
  orprojectname: string;
  orroute: number;
  pricelist: number;
  oridagent: number;
  oragent: string;
  idcmp: number;
  cmpname: string;
  idwh: number;
  whname: string;
  idwhloc?: number;
  username: string;
  orstatus: number;
  orstatusname: string;
  ordeliverydate: string;
  ordate2: string;
  ordate: string;
  ordocdate: string;
  orduedate: string;
  orpriority: string;
  orpayterms: string;
  orpayform: string;
  orpaymethod: string;
  orcfdiuse: string;
  orcurrency: string;
  orexchangerate: number;
  orclas: string;
  orsubclas: string;
  orobsnew: string;
  orleyend: string;
  orsubtotal: number;
  ortaxes: number;
  orret: number;
  ortotal: number;
  ortotaldue: number;
  oridcot: number;
  oridped: number;
  oridcfdi: number;
  orxmlurl: string;
  orfiscal?: OrderFiscalStatus;
  orfiscalref?: string;
  /** Folio de la global vigente que lo incluye, si el saldo sigue en el documento. */
  orglobalref?: string;
  orstatusinbox?: string;
  ortags?: TagType[];
  orisassorted?: number;
  /** 1 si el surtido ya generó movimientos de inventario (no se puede editar). */
  orassortmoved?: number;
  /** 1 si alguna partida ya se vendió (total o parcialmente). */
  orhaspartial?: number;
  /** 1 si trae despiece de Veta (pedido VET o ticket con cortes de caja). */
  orhascutlist?: number;
  orproduction?: OrderProductionType | null;
  /** Tiene algo que producir (despiece o productos con ruta) y aún no tiene OP. */
  orproducible?: boolean;
  /** 1 si el CFDI se timbra como factura global (público en general). */
  orisglobal?: number;
  /** c_Periodicidad del SAT (01-05). Sólo con orisglobal = 1. */
  orglobalperiod?: string;
  /** c_Meses del SAT (01-12 meses, 13-18 bimestres). Sólo con orisglobal = 1. */
  orglobalmonths?: string;
  /** Año del periodo facturado. Sólo con orisglobal = 1. */
  orglobalyear?: string;
  ordetail: OrderDetailType[];
  orfields: ConceptFieldsValuesType[];
  ormovements?: OrderMovementType[];
  orlogs?: OrderLogType[];
};

export type GlobalInvoiceDocType = {
  idor: number;
  type: number;
  folio: string;
  docdate: string;
  customer: string;
  buyer: string;
  currency: string;
  total: number;
  due: number;
  statusname: string;
};

export type RelatedDocKindType = "orders" | "purchaseorders" | "inventory_orders";

export type RelatedDocType = {
  doc: RelatedDocKindType;
  id: number;
  folio: string;
  tipo: string;
  fecha: string;
  estatus: string;
  parentesco: string;
  total: string | null;
  pendiente: string | null;
  moneda: string | null;
  uuid: string | null;
};

export type CfdiRelationInputType = { iddoc: number; reltype: string };

export type CfdiRelationDocType = {
  iddoc: number;
  folio: string;
  doctype: number;
  stamped: boolean;
  date: string;
  total: number;
  currency: string;
  status: number;
  statusname: string;
  uuid: string;
};

export type CfdiRelationType = CfdiRelationDocType & { reltype: string };

export type PartyInboxType = {
  idinbox: number;
  inboxname: string;
  inboxdescription: string;
  datacount: number;
};

export type PartyLogType = {
  idpartylog: number;
  logidparty: number;
  statusinbox: string;
  lognotes: string;
  logfile: string;
  logcontactdate: string;
  logiduser: string;
  logusername: string;
  logcreatedat: string;
};

// Un contacto se captura a mano o se relaciona con un party existente
// (idparty > 0): el party autorrellena los campos al darlo de alta, pero los
// valores guardados son los del formulario y siguen siendo editables.
export type ContactType = {
  name: string;
  position: string;
  tel1: string;
  email: string;
  idparty?: number;
  partycode?: string;
};

export type PartyType = {
  idparty: number;
  uuidparty: string;
  partycode: string;
  partyname: string;
  partytruename: string;
  partyrfc: string;
  partyrf: number;
  partyaddress: string;
  partycp: string;
  partynumregidtrib?: string;
  partytaxcountry?: string;
  partycfdiuse?: string;
  partypayform?: string;
  partypaymethod?: string;
  partyagent: number;
  partyagentname: string;
  partypricelist: number;
  partytel: string;
  partyemail: string;
  partytype: number;
  partytypename: string;
  partyzone: string;
  partyclas: string;
  partysubclas: string;
  partycreditdays: number;
  partycreditlimit: number;
  partyobs: string;
  partycsf: string;
  partyorigin: number;
  partyoriginname?: string;
  contacts: ContactType[];
  entities?: PartyEntityType[];
  addresses: {
    idaddress?: number;
    name: string;
    address: string;
    cp: string;
    latlong: string;
    references: string;
  }[];
  partyrecord: RecordType[];
  partyfields: ConceptFieldsValuesType[];
  logs: PartyLogType[];
  partystatus: number;
  partystatusinbox: string;
  iscustomer: number;
  issupplier: number;
  isrh: number;
  partydepartment?: number;
  partydepartmentname?: string;
  partyidcmp?: number;
  /** Negocio; 0 = todos. */
  partyidbus?: number;
  partycmpname?: string;
  partyphoto?: string;
  partypipelines?: {
    idpipe: number;
    pipeline: string;
    idpipestep: number | null;
    step: string | null;
    stepcolor: string | null;
    date: string | null;
    idpipeparty: number;
  }[];
  partytags?: TagType[];
  partycreatedat?: string | null;
  partylat?: string;
  partylng?: string;
};

export type PayFormType = {
  idpf: number;
  code: string;
  name: string;
  shortname: string;
  statuspos: number;
  statusorder: number;
  statuspo: number;
  commtypepos: number;
  commclaspos: number;
  commqtypos: number;
};

export type PaymentDetType = {
  idpayd?: number;
  iddoc: number;
  docnumber?: string;
  currency?: string;
  total?: number;
  totaldue?: number;
  totalpay?: number;
};

export type PaymentType = {
  idpay: number;
  paytype: string;
  idcmp: number;
  cmpname: string;
  idtarget: number;
  targetname: string;
  idpos?: number;
  payfolio?: string;
  paysource?: string;
  paynumber: string;
  payreference: string;
  paydate: string;
  createdat?: string;
  payform: string;
  paycurrency: string;
  payexchangerate: number;
  payobs: string;
  payevidence: string;
  paystatus: number;
  paystatusname: string;
  paytotal: number;
  paydocs: PaymentDetType[];
  idcfdi?: number;
  paycfdiuuid?: string;
  paycfdixmlurl?: string;
  stampedamount?: number;
};

export type PipelineStepType = {
  idpipestep: number;
  stepname: string;
  stepcolor: string;
  steporder: number;
  stepstatus: number;
};

export type PipelineType = {
  idpipe: number;
  pipelinename: string;
  pipelinedescription: string;
  pipelinesteps: PipelineStepType[];
  partyInfo?: {
    idparty: number;
    currentStage: number;
    currentStageName: string;
    currentStageColor: string;
    history: Array<{
      idhistory: number;
      idstage: number;
      stageName: string;
      stageColor: string;
      date: string;
      createdAt?: string;
      user: string;
      comments: string;
      action: "forward" | "backward" | "created";
      /** false = renglón viejo sin cambio de etapa (el contacto ya está en la bitácora). */
      changed?: boolean;
      event?: {
        /** Workitem del seguimiento (la llave); idcal es su entrada de calendario. */
        idwi: number;
        idcal: number;
        title: string;
        start: string;
        end: string;
        type: string;
        notes: string;
        status: number;
      } | null;
    }>;
  };
};

export type POSSessionType = {
  idpos: number;
  iduser: number;
  username: string;
  startdate: string;
  enddate: string;
  idcmp: number;
  cmpname: string;
  idwh: number;
  whname: string;
  pricelist: number;
  initialcash: number;
  initialobs: string;
  finalcash: number;
  finalobs: string;
  remainingcash: number;
  cashpayed: number;
  cashexpenses: number;
  cashwithdrawals: number;
  pendingwithdrawals: number;
  cashdif: number;
  totalsale: number;
  totalpayed: number;
  expenses: number;
  posstatus: number;
  statusname: string;
  tickets: POSTicketType[];
  payformAccounts: Record<string, number>;
  payformAccountsByCmp?: Record<string, Record<string, number>>;
  users: { iduser: number; username: string }[];
};

export type POSTicketType = {
  idticket: number;
  idpos: number;
  doccode?: string;
  docnumber: number;
  idcmp?: number;
  cmpname?: string;
  subtotal: number;
  taxes: number;
  retentions: number;
  total: number;
  totaldue: number;
  payform: number;
  iduser: number;
  username: string;
  idcmer?: number;
  cmername: string;
  pricelist?: number;
  obs?: string;
  agentname: string;
  idagents?: number[];
  canceluser: number;
  cancelusername: string;
  canceldate: string;
  createdat: string;
  ticketstatus: number;
  ticketstatusname: string;
  idwh: number;
  whname: string;
  idcfdi?: number;
  payformsummary: {
    method: string;
    amount: number;
  }[];
  detail: {
    idtdet: number;
    idticket: number;
    idprod: number;
    prodcode?: string;
    prodname: string;
    idunit: number;
    unitname: string;
    quantity: number;
    price: number;
    pricelist?: number;
    taxes: TaxType[];
    subtotal: number;
    total: number;
    obs?: string;
    modifiers?: LineModifierType[];
    prodbatch?: number;
  }[];
};

export type RestaurantStationType = {
  idkst: number;
  name: string;
  color: string;
  order: number;
  print: boolean;
};

export type RestaurantCategoryType = {
  idpcat: number;
  name: string;
  pos: boolean;
  color: string;
  order: number;
  idkst: number;
  products: number;
};

export type ModifierOptionType = {
  idmo: number;
  name: string;
  price: number;
  idprod: number;
  prodname?: string;
  qty: number;
  order?: number;
};

export type ModifierGroupType = {
  idmg: number;
  name: string;
  min: number;
  max: number;
  order: number;
  products?: number;
  options: ModifierOptionType[];
};

export type LineModifierType = {
  idmo: number;
  idmg: number;
  name: string;
  price: number;
};

export type RestaurantStatusType = {
  orders: boolean;
  kitchen: boolean;
  ordersAccess: boolean;
  kitchenAccess: boolean;
  ordersActions: Record<string, boolean>;
  kitchenActions: Record<string, boolean>;
};

export type RestaurantMenuProductType = {
  idprod: number;
  prodcode: string;
  prodname: string;
  produnit: number;
  produnitname: string;
  idpcat: number;
  specsheeturl: string;
  taxvalues: TaxType[];
  [price: `prodprice${number}`]: number;
};

export type RestaurantPosMenuType = {
  enabled: boolean;
  categories?: { idpcat: number; name: string; color: string; order: number }[];
  products?: RestaurantMenuProductType[];
  groups?: ModifierGroupType[];
  productGroups?: Record<number, number[]>;
};

export type RestaurantProductSettingsType = {
  idkst: number;
  groups: number[];
};

export type RestaurantServiceType = "delivery" | "takeout" | "counter";

export type RestaurantOrderStatusType =
  | "open"
  | "kitchen"
  | "ready"
  | "onroute"
  | "delivered"
  | "cancelled";

export type RestaurantChannelType = {
  key: string;
  name: string;
  pricelist: number;
  idparty: number;
  credit: boolean;
  partyname?: string;
};

export type RestaurantOrderLineType = {
  idord: number;
  idprod: number;
  name: string;
  qty: number;
  price: number;
  total: number;
  modifiers: LineModifierType[];
  note: string;
  idkst: number;
  sent: boolean;
  done: boolean;
  status: number;
  cancelreason: string;
};

export type RestaurantOrderType = {
  idor: number;
  folio: string;
  number: number;
  day: string;
  service: RestaurantServiceType;
  channel: string;
  idcmer: number;
  name: string;
  phone: string;
  idaddress: number;
  address: string;
  references: string;
  latlong: string;
  pricelist: number;
  payform: string;
  paywith: number;
  promised: string;
  obs: string;
  subtotal: number;
  taxes: number;
  total: number;
  status: RestaurantOrderStatusType;
  iddriver: number;
  drivername: string;
  charged: boolean;
  ticket: string;
  cancelreason: string;
  createdat: string;
  sentat: string;
  readyat: string;
  onrouteat: string;
  deliveredat: string;
  cancelledat: string;
  unsent: number;
  pendingtickets: number;
  items: number;
  lines?: RestaurantOrderLineType[];
};

export type RestaurantOrderInputType = {
  idor?: number;
  service: RestaurantServiceType;
  channel: string;
  idcmer?: number;
  idaddress?: number;
  name?: string;
  phone?: string;
  address?: string;
  references?: string;
  latlong?: string;
  payform?: string;
  paywith?: number;
  promised?: string;
  obs?: string;
  saveCustomer?: boolean;
  send?: boolean;
  lines: {
    idord?: number;
    idprod: number;
    qty: number;
    modifiers?: { idmo: number }[];
    note?: string;
  }[];
};

export type RestaurantCustomerType = {
  idparty: number;
  name: string;
  phone: string;
  addresses: {
    idaddress: number;
    name: string;
    address: string;
    references: string;
    latlong: string;
  }[];
};

export type RestaurantQuoteLineType = {
  name: string;
  price: number;
  total: number;
  error: string;
};

export type RestaurantDriverType = {
  iduser: number;
  name: string;
  onroute: number;
};

export type KitchenTicketType = {
  idkt: number;
  idor: number;
  idkst: number;
  round: number;
  createdat: string;
  number: number;
  service: RestaurantServiceType;
  name: string;
  channel: string;
  obs: string;
  promised: string;
  cancelled: boolean;
  lines: {
    idki: number;
    name: string;
    qty: number;
    modifiers: string;
    note: string;
    done: boolean;
    cancelled: boolean;
  }[];
};

export type KitchenBoardType = {
  now: string;
  recallable: boolean;
  tickets: KitchenTicketType[];
};

export type PriceListType = {
  idpl: number;
  listnumber: number;
  name: string;
};

export type ProcessType = {
  processTitle?: string;
  processSubtitle?: string;
  processDetails?: string;
  processDate?: string;
  processInventory?: string;
  processAgent?: string;
  processStatus?: string;
  processOrder?: number;
};

export type ProductType = {
  idprod: number;
  idcmp: number;
  /** Negocio; 0 = todos. */
  idbus?: number;
  cmpname: string;
  prodtypecode: string;
  prodtype: string;
  prodcode: string;
  prodname: string;
  proddescription: string;
  produnit: number;
  produnitname: string;
  prodclasificationcode: string;
  prodclasification: string;
  prodbarcode: string;
  prodfamily: number;
  prodfamilyname: string;
  prodgroup: number;
  prodgroupname: string;
  prodsubgroup: number;
  prodsubgroupname: string;
  prodclas?: string;
  prodsubclas?: string;
  prodcategory?: number | string;
  prodbatch: number;
  prodexpiration: number;
  prodprice1: number;
  prodprice2: number;
  prodprice3: number;
  prodprice4: number;
  prodprice5: number;
  prodprice6: number;
  costorep: number;
  costoprom: number;
  costocal: number;
  specsheeturl: string;
  prodcvesat: string;
  produnisat: string;
  /** Medidas en mm. */
  prodlength?: number;
  prodwidth?: number;
  prodthickness?: number;
  prodweight?: number;
  /** Tiene ruta de producción con alguna etapa. */
  prodroute?: boolean;
  unitPrices: {
    idunit: number;
    unitname: string;
    pricelist: number;
    pricelistname: string;
    price: number;
  }[];
  units: {
    idunit: number;
    unitname: string;
    factor: number;
    isbase: boolean;
  }[];
  prodfields: ConceptFieldsValuesType[];
  taxvalues: TaxValueType[];
  inventoryTracked: boolean;
  /** Publicable en e-commerce (página web, Shopify...). */
  ecommercePublish?: boolean;
  pricePerUnit: boolean;
  /** Pestaña Materiales: receta de producción o se descuentan al vender. */
  prodmaterialsuse?: ProductMaterialsUseType;
  prodbarcodes: BarcodeType[];
  prodlocations: ProductLocationType[];
  /** Existencia total (solo cantidades positivas). La manda get-products. */
  prodstock?: number;
  maxqty: number;
  minqty: number;
};

export type ProductMaterialsUseType = "production" | "sale";

export type ProductLocationType = {
  idprodloc: number;
  idprod: number;
  idwh: number;
  whname: string;
  idwhloc: number;
  whlocname: string;
  qty: number;
};

export type AssortionDetailType = {
  idad: number;
  idprod: number;
  prodcode: string;
  prodname: string;
  produnit: number;
  produnitname: string;
  quantity: number;
  orderquantity: number;
};

export type AssortionRelatedDoc = {
  iddoc: number;
  docnumber: string;
  type: number;
  quantity: number;
};

export type AssortionType = {
  idassort: number;
  assortnumber: string;
  ordernumber?: string;
  idcmp: number;
  cmpname: string;
  idwh: number;
  whname: string;
  party: number;
  partyname: string;
  assortdate: string;
  assortobs: string;
  assortuser?: string;
  status: number;
  statusname: string;
  createdat: string;
  assortdetail: AssortionDetailType[];
  relatedDocs: AssortionRelatedDoc[];
};

export interface ReceptionType {
  idrecep: number;
  recepnumber: string;
  idcmp: number;
  cmpname: string;
  idwh: number;
  whname: string;
  idwhloc?: number;
  party: number;
  partyname: string;
  recepdate: string;
  recepobs: string;
  status: number;
  statusname: string;
  createdat: string;
  evidence: string;
  recepdetail: any[];
  selectedDocs: any[];
}

export type ReceptionLineFieldType =
  | "code"
  | "name"
  | "unit"
  | "quantity"
  | "packing"
  | "batch"
  | "expiration";

export type ReceptionPdfTableType = {
  headers: string[];
  rows: string[][];
  fields: (ReceptionLineFieldType | "")[];
  declaredTotal: number;
};

export type ReceptionProductType = Pick<
  ProductType,
  "idprod" | "prodcode" | "prodname" | "produnit" | "produnitname" | "prodbatch"
> & {
  units: { idunit: number; unitname: string; factor: number }[];
};

export type ReceptionDocLineType = {
  code: string;
  name: string;
  unit: string;
  quantity: number;
  packing: string;
  batch: string;
  expiration: string;
};

export type ReceptionMatchType = {
  doclink: string;
  product: ReceptionProductType | null;
  idunit: number;
};

export type ReceptionMatchLineType = ReceptionDocLineType & ReceptionMatchType;

export type ReceptionColumnsConfigType = {
  columns: Partial<Record<ReceptionLineFieldType, string>>;
  defaults: Partial<Record<ReceptionLineFieldType, string>>;
  fillDown: ReceptionLineFieldType[];
};

export type ReceptionPdfTemplateType = {
  idtemplate: number;
  name: string;
  config: ReceptionColumnsConfigType & {
    sampleHeaders?: { main: string[]; concepts: string[] };
  };
};

export type ReceptionPreviewLineType = ReceptionMatchLineType & {
  key: number;
  manual: boolean;
};

export type ReceptionImportRowType = {
  idprod: number;
  prodcode: string;
  prodname: string;
  produnit: number;
  produnitname: string;
  factor: number;
  prodbatch: number;
  quantity: number;
  batchName: string;
  packingName: string;
  expirationDate: string;
  doclink: string;
};

export type ReceptionPdfProgressType = { done: number; total: number };

export type ReceptionPageReadResultType = {
  table?: ReceptionPdfTableType;
  error?: string;
  retry?: boolean;
};

export type ReceptionPdfReadOptionsType<F, S> = {
  file: F;
  maxPageBytes: number;
  signal: S;
  readPage: (
    page: F,
    headers: string[],
  ) => Promise<ReceptionPageReadResultType>;
  onProgress: (progress: ReceptionPdfProgressType) => void;
};

export type ReceptionImportStepType =
  "upload" | "template" | "reading" | "mapping" | "preview";

export type ReceptionBulkFieldType =
  | "product"
  | "unit"
  | "quantity"
  | "packing"
  | "batch"
  | "expiration";

export type ReceptionDocImportPropsType = {
  show: boolean;
  darkMode?: boolean;
  idcmp: number;
  party: number;
  onHide: () => void;
  onPartyChange: (party: number) => void;
  onAdd: (rows: ReceptionImportRowType[]) => void;
};

export type ReceptionPdfMapperPropsType = {
  darkMode?: boolean;
  table: ReceptionPdfTableType;
  initial: ReceptionColumnsConfigType;
  templates: ReceptionPdfTemplateType[];
  templateId: number;
  notice?: string;
  onSave: (name: string, config: ReceptionColumnsConfigType) => Promise<void>;
  onConfirm: (config: ReceptionColumnsConfigType, templateId: number) => void;
  onCancel: () => void;
};

export type ReceptionColumnsTablePropsType = {
  darkMode?: boolean;
  headers: string[];
  config: ReceptionColumnsConfigType;
  sample?: ReceptionPdfTableType | null;
  onChange: (config: ReceptionColumnsConfigType) => void;
};

export type ReceptionPdfTemplateEditorPropsType<F> = {
  darkMode?: boolean;
  template: ReceptionPdfTemplateType | null;
  readSample: (file: F) => Promise<ReceptionPdfTableType | null>;
  onSave: (
    name: string,
    config: ReceptionColumnsConfigType,
    headers: string[],
    idtemplate: number,
  ) => Promise<boolean>;
  onCancel: () => void;
};

export type ImportTemplatePickerPropsType = {
  darkMode?: boolean;
  templates: { idtemplate: number; name: string }[];
  value: number;
  systemLabel: string;
  onChange: (idtemplate: number) => void;
  onNew: () => void;
  onEdit: () => void;
  onDeleted: (idtemplate: number) => void;
};

export type ReceptionDocPreviewPropsType = {
  darkMode?: boolean;
  idcmp: number;
  party: number;
  lines: ReceptionPreviewLineType[];
  declaredTotal: number;
  warnings: string[];
  matching: boolean;
  onPartyChange: (party: number) => void;
  onLinesChange: (lines: ReceptionPreviewLineType[]) => void;
  onChangeColumns?: () => void;
  onCancel: () => void;
  onConfirm: () => void;
};

export type InvOrderRow = {
  idassort: number;
  assortnumber: string;
  cmpname: string;
  whname: string;
  partyname: string;
  assortdate: string;
  statusname: string;
  idcmp?: number;
  idwh?: number;
  idwhloc?: number;
  party?: number;
  assortobs?: string;
  assortdetail?: any[];
  scanned?: number;
  scannedlines?: number;
  scannablelines?: number;
};

export type UnitRow = {
  idunit: number;
  unitname: string;
  satcode: string;
  productCount: number;
};

export type ConflictProduct = {
  idprod: number;
  prodcode: string;
  prodname: string;
};

export type ProductMediaType = {
  idmedia: number;
  name: string;
  ext: string;
  size: number;
  createdat: string;
  url: string;
};

export type ProductDocumentKindType =
  | "drawing"
  | "datasheet"
  | "certificate"
  | "manual"
  | "other";

export type ProductDocumentScopeType = "sales" | "purchases";

export type ProductDocumentType = {
  idpdoc: number;
  idprod: number;
  name: string;
  type: ProductDocumentKindType;
  insales: boolean;
  inpurchases: boolean;
  status: number;
  version: number;
  filename: string;
  path: string;
  size: number;
  user: string;
  versiondate: string;
};

export type ProductDocumentHistoryType = {
  versions: {
    idpdv: number;
    number: number;
    notes: string;
    filename: string;
    path: string;
    size: number;
    user: string;
    createdat: string;
  }[];
  changes: {
    idlog: number;
    event: string;
    detail: string;
    user: string;
    createdat: string;
  }[];
};

export type ProductDocumentAttachmentType = {
  url: string;
  filename: string;
  contentType: string;
  size: number;
};

export type ProductVariableType = {
  variableid: number;
  variablename: string;
  variabletype: string;
  variableapi: string;
  variablevalue: number;
};

export type ProjectType = {
  idproject: number;
  projectname: string;
  projectcover: string;
  projectvideo: string;
  projectblueprint: string;
  projectdescription: string;
  projecturl: string;
  projectlongdescription: string;
  projectpropertytype: string;
  projectlatlong: string;
  projectrentpricetype: string;
  projectmaxpeople: number;
  projectfields: ConceptFieldsValuesType[];
  records: RecordType[];
  budgets: {
    idbudget: number;
    budgetclas: string;
    budgetsubclas: string;
    budgetdescription: string;
    budgetstatus: number;
    budgetvalue: number;
  }[];
  media: {
    idmedia: number;
    medianame: string;
    mediapath: string;
  }[];
  content?: OrderDetailType[];
};

export type PromotionPayloadType = {
  name: string;
  day:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday"
    | "all"
    | "weekends"
    | "weekdays"
    | string;
  startDate: string;
  endDate: string;
  startHour: string;
  endHour: string;
  discountType: "fixed" | "percent";
  discountValue: number;
  products: { idprod: number; prodcode: string }[];
  type: string;
  requirement: number;
  origin?: string;
};

export type PromotionsFormPropsType = {
  initialData?: any;
  onSaved?: () => void;
  modalMode: string;
};

export type PODetailType = {
  idpod: number;
  idpo: number;
  idprod: number;
  prodcode: string;
  prodname: string;
  produnit: number;
  produnitname: string;
  xmlprodcode?: string;
  xmlprodname?: string;
  taxes: TaxType[];
  quantity: number;
  qtyrecived?: number;
  qtyinvoiced?: number;
  factor?: number;
  price: number;
  subtotal: number;
  discount?: number;
  total: number;
  prodbatch?: number;
  prodexpiration?: number;
  /** Lote y caducidad de entrada cuando la factura mete inventario directo. */
  batchname?: string;
  expiration?: string;
};

export type POType = {
  idpo: number;
  potype: number;
  podocnumber: string;
  podocnumber2: string;
  idsupp: number;
  suppcode: string;
  suppname: string;
  supprfc?: string;
  idcmp: number;
  cmpname: string;
  idwh: number;
  whname: string;
  poproject: number;
  username: string;
  postatus: number;
  postatusname: string;
  podate: string;
  pocreatedat?: string;
  podocdate: string;
  poduedate: string;
  podeliverydate?: string;
  idpos?: number;
  poconcept: string;
  popriority: string;
  popayterms: string;
  pocurrency: string;
  poexchangerate: number;
  pocontact: string;
  poaddress: string;
  poclas: string;
  posubclas: string;
  popaymethod: string;
  popayform: string;
  pocfdiuse: string;
  poobsnew: string;
  posubtotal: number;
  podiscount?: number;
  potaxes: number;
  poret: number;
  pototal: number;
  pototaldue: number;
  poevidence1: string;
  poaccount?: number;
  poaccountdest?: number;
  pocredit?: number;
  poinvoiced?: boolean;
  podetail: PODetailType[];
  pofunnel: number;
  pofields: ConceptFieldsValuesType[];
};

export type PoFromOrderSourceType = "order" | "sale";

export type OrderPurchasePlanLineType = {
  idprod: number;
  code: string;
  name: string;
  idunit: number;
  unitname: string;
  need: number;
  onhand: number;
  onorder: number;
  shortfall: number;
  idsupp: number;
  suppname: string;
  suppsource: "link" | "last" | "";
  price: number;
  fallbackprice: number;
  supplierprices: Record<number, number>;
};

export type OrderPurchaseLinkedPoType = {
  idpo: number;
  folio: string;
  suppname: string;
  status: number;
  statusname: string;
  total: number;
  currency: string;
};

export type OrderPurchasePlanType = {
  order: {
    idor: number;
    folio: string;
    type: number;
    idcmp: number;
    idwh: number;
    currency: string;
  };
  lines: OrderPurchasePlanLineType[];
  linkedpos: OrderPurchaseLinkedPoType[];
};

export type PurchaseFromOrderLineType = {
  idprod: number;
  quantity: number;
  idsupp: number;
  price: number;
};

export type CreatedPoFromOrderType = {
  idpo: number;
  folio: string;
  suppname: string;
  total: number;
};

export type CurrencyType = {
  idcur: number;
  curcode: string;
  curname: string;
};

export type QuickActionType = {
  key: string;
  icon: any;
  label: string;
  path: string;
  category: string;
  state?: Record<string, unknown>;
  access: number[];
  actionKey?: string;
};

export type CascadeDiscountProduct = {
  idprod: number;
  prodcode: string;
  prodname: string;
};

export type CascadeDiscount = {
  idpromo: number;
  name: string;
  mode: "authorized" | "open";
  tier1: number[];
  tier2: number[];
  openMin: number;
  openMax: number;
  openCascade: boolean;
  products: CascadeDiscountProduct[];
};

export type OrderDetailWithDiscount = OrderDetailType & {
  discount?: number;
};

export type RecordType = {
  idrecord?: number;
  rocordparent?: number;
  recordiddoc?: number;
  recorddoctype?: string;
  recordmime?: string;
  recordtype: string;
  recordname: string;
  recordnotes?: string;
  recordplan?: string;
  recordfile?: string | any;
  recordstatus?: number;
  recordstatusname?: string;
  recordcreatedat?: string;
  recordupdatedat?: string;
  recordversion?: string;
  recordidparent?: number;
  recordexpiration?: string;
  section?: string;
  recordsection?: string;
  recordfields?: {
    idconcept: number;
    fieldcode: string;
    fvalue: string;
    fieldname?: string;
    fexpiration?: string;
  }[];
  recordfieldfiles?: Record<string, { file: any; expiration?: string }>;
};

export type CountryType = {
  idcon: number;
  /** ISO 3166-1 alfa-2, en mayusculas. */
  code: string;
  name: string;
  /** Lada de la UIT, sin el `+` y sin el area: 1 para todo el plan
      norteamericano, 52 para Mexico. */
  phonecode: number;
  /** Nombre del icono de Iconify, p. ej. `circle-flags:mx`. */
  flagicon: string;
  /** ISO 3166-1 alfa-3 = clave c_Pais del SAT (ResidenciaFiscal). Vacio si
      el SAT no la tiene en su catalogo. */
  code3: string;
};

export type RegimeType = {
  idreg: number;
  regcode: number;
  regname: string;
};

export type ReportsSQLType = {
  idrsql: number;
  type: string;
  code: string;
  name: string;
  filters: object;
  graphs: object;
};

export type ShortcutPrefType = {
  key: string;
  order: number;
  isvisible: number;
};

export type SubMenuItemType = {
  idmm2: number;
  idmm_mm2: number;
  name_mm2: string;
  link_mm2: string;
  order_mm2: number;
  access_menu: number;
  actions?: Record<
    string,
    { label: string; fields?: ActionFieldType[]; danger?: boolean }
  >;
  userActions?: Record<string, ActionUserValueType>;
  status_mm2: number;
};

export type SupplierType = {
  idsupp: number;
  suppcode: string;
  suppname: string;
  supprfc: string;
  supprf: number;
  suppaddress: string;
  suppcp: string;
  supptypecode: string;
  supptype: string;
  suppclas: string;
  suppsubclas: string;
  suppcreditdays: number;
  suppcreditlimit: number;
  contacts: ContactType[];
  addresses: {
    name: string;
    address: string;
    cp: string;
    latlong: string;
    references: string;
  }[];
  suppfields: ConceptFieldsValuesType[];
  supprecord: RecordType[];
  suppobs: string;
  suppstatus: number;
};

export type SystemSettingsType = {
  sw_cfdi: boolean;
  decimals: number;
  timezone: string;
  orders_pricelist_mode: string;
  /** none | document | line (ORDER_ENTITY_MODE_*). Falta = none. */
  orders_entity_mode?: string;
  /** block | cascade (CANCEL_MODE_*). Falta = block. */
  orders_cancel_mode?: string;
  po_cancel_mode?: string;
  price_list_by_line: boolean;
  reserve_inventory_on_order: boolean;
  allow_orders_without_stock: boolean;
  allow_requisitions_without_stock: boolean;
  inventory_deduction_on_invoice: boolean;
  assign_agents_on_order: boolean;
  stamp_backdate?: boolean;
  business_review_enabled?: boolean;
  pos_warehouse_mode: string;
  pos_company_mode?: "initial" | "open";
  pos_pricelist_mode: string;
  pos_blind_cash_count: boolean;
  pos_withdrawal_mode?: "self" | "validated";
  pos_print_mode?: "tab" | "silent" | "none";
  restaurant_channels?: RestaurantChannelType[];
  restaurant_delivery_product?: number;
  restaurant_company?: number;
  restaurant_warehouse?: number;
  restaurant_series?: string;
  restaurant_kds_warn_min?: number;
  restaurant_kds_late_min?: number;
  restaurant_autosend_kitchen?: boolean;
  pos_docnumber_capture: boolean;
  pos_self_billing: boolean;
  selfbilling_require_token?: boolean;
  /** Cómo busca el comprador su compra en la autofactura. Falta = folio. */
  selfbilling_search?: SelfBillingSearchType;
  ml_invoice_link?: MlInvoiceLinkConfigType;
  open_portal?: { siteId: string; subdomain: string; hostname: string };
  project_property_managment: boolean;
  inventory_addition_on_po: boolean;
  /** Documento que genera órdenes de compra por faltantes. Falta = order. */
  po_from_order_source?: PoFromOrderSourceType;
  inventory_movement_on_transfer: boolean;
  inventory_assign_to_party?: boolean;
  inventory_picking_mode: string;
  /** orders | sales | both. Falta = orders. */
  inventory_assortment_source?: "orders" | "sales" | "both";
  inventory_picking_scanner_only?: boolean;
  /** Largo, ancho, espesor y peso en la ficha del producto. Falta = true. */
  f_prod_field_show_measures?: boolean;
  production_send_mode?: ProductionSendModeType;
  f_order_field_value_date1: string;
  f_order_field_show_date1: boolean;
  f_order_field_value_datetype1: string;
  f_order_field_value_date2: string;
  f_order_field_show_date2: boolean;
  f_order_field_value_payform: string;
  f_order_field_show_payform: boolean;
  f_order_field_value_paymethod: string;
  f_order_field_show_paymethod: boolean;
  f_order_field_show_cfdiuse: boolean;
  f_order_field_show_bankaccount: boolean;
  f_order_field_show_project: boolean;
  f_order_field_value_statusinbox: string;
  f_order_field_show_statusinbox: boolean;
  f_order_field_default_credit: number;
  f_expense_field_show_folio: boolean;
  f_expense_field_show_supplier: boolean;
  f_expense_field_show_warehouse: boolean;
  f_expense_field_show_clas: boolean;
  f_expense_field_show_currency: boolean;
  f_expensereq_field_show_folio: boolean;
  f_expensereq_field_show_supplier: boolean;
  f_expensereq_field_show_warehouse: boolean;
  f_expensereq_field_show_clas: boolean;
  f_expensereq_field_show_currency: boolean;
  f_po_field_value_payform: string;
  f_po_field_show_payform: boolean;
  f_po_field_value_paymethod: string;
  f_po_field_show_paymethod: boolean;
  f_po_field_show_cfdiuse: boolean;
  f_po_field_show_conditions: boolean;
  f_po_field_show_deliverto: boolean;
  f_po_field_show_deliverin: boolean;
  f_po_field_show_date: boolean;
  f_po_field_show_project: boolean;
  f_po_field_hide_cost?: boolean;
  f_cmer_field_show_pricelist: boolean;
  f_cmer_field_value_pricelist: number;
  f_cmer_field_show_type: boolean;
  f_cmer_field_value_type: number;
  f_cmer_field_show_group: boolean;
  f_cmer_field_show_address: boolean;
  f_cmer_field_show_cp: boolean;
  f_cmer_field_show_tel: boolean;
  f_cmer_field_show_email: boolean;
  f_cmer_field_show_creditday: boolean;
  f_cmer_field_show_creditlimit: boolean;
  f_cmer_field_show_zone: boolean;
  f_cmer_field_show_clas: boolean;
  f_cmer_field_show_subclas: boolean;
  f_cmer_field_show_origin: boolean;
  s_cmer_title_leyend: string;
  s_cot_pdf_leyend: string;
  s_ped_pdf_leyend: string;
  s_fac_pdf_leyend: string;
  s_ticket_pdf_leyend: string;
  pdf_template_1_es: boolean;
  pdf_template_2_es: boolean;
  pdf_template_3_es: boolean;
  pdf_template_1_en: boolean;
  pdf_template_2_en: boolean;
  pdf_template_3_en: boolean;
  pdf_template_default: string;
  airecord_record: string;
};

export type TagType = {
  idtag: number;
  tagname: string;
  tagcolor: string;
  tagdoctype: string;
};

export type TaxType = {
  idtax: number;
  taxentry: number;
  taxcode: string;
  taxname: string;
  // null = el impuesto no aplica; 0 = aplica a tasa cero
  taxporc: number | null;
  taxvalue: number;
  taxbase: number;
  taxorder: number;
  taxside: number;
  taxclas: string;
  taxidcmp?: number;
};

export type TaxValueType = {
  idtaxval: number;
  idtax: number;
  taxentry: number;
  taxcode: string;
  taxname: string;
  taxtype: string;
  taxiddoc: number;
  // null = el impuesto no aplica; 0 = aplica a tasa cero
  taxporc: number | null;
  taxvalue: number;
  taxbase: number;
  taxorder: number;
  taxside: number;
  taxclas: string;
  taxidcmp?: number;
};

export type ThemeType = {
  secondary: string;
  background: string;
  primaryText: string;
  secondaryText: string;
  complementary: string;
  disabled: string;
  [key: string]: string | number | boolean | undefined;
};

export type TicketDetail = {
  code: string;
  name: string;
  unit: string;
  quantity: number;
  price: number;
  subtotal: number;
  total: number;
};

export type SelfBillingSearchType = "folio" | "data" | "both";

export type MlInvoiceLinkConfigType = { link?: string; text?: string };

export type TicketChoiceType = {
  idor: number;
  folio: string;
  docdate: string;
  total: number;
};

export type TicketInfo = {
  idor: number;
  folio: string;
  /** type_or del documento: 3 = nota, 4 = ticket */
  doctype: number;
  docdate: string;
  subtotal: number;
  taxes: number;
  ret: number;
  total: number;
  customer: string;
  detail: TicketDetail[];
  regimes: { regcode: string; regname: string }[];
};

export type UnitType = {
  idunit: number;
  unitname: string;
};

export type UserType = {
  iduser: number;
  username: string;
  name: string;
  mail: string;
  tel: string;
  rol: string;
  type: number[];
  companies: number[];
  businesses?: number[];
  warehouses: number[];
  teammembers: number[];
  signedurl: string;
  profileimage: string;
  mailhost: string;
  mailport: string;
  mailsecure: string;
  mailauth: string;
  mailpass: string;
  party_type?: number;
  idprofile?: number;
  idparty?: number;
};

export type ProfileType = {
  idprofile: number;
  name: string;
  description: string;
  status: number;
};

export type ViewType =
  | typeof VIEW_TABLE
  | typeof VIEW_BOARD
  | typeof VIEW_GALLERY;

export type WarehouseLocationType = {
  idwhloc: number;
  whlocidwh: number;
  whlocidparty?: number;
  whlocname: string;
  whloccolor: string;
};

export type WarehouseType = {
  idwh: number;
  whcode: string;
  whname: string;
  /** Negocio; 0 = todos. */
  whidbus?: number;
  whtype: string;
  whclas: string;
  whsubclas: string;
  whaddress: string;
  whcp: string;
  whlatlong: string;
  whforsale: number;
  whlocations: object[];
  whstatus: string;
  whcolor: string;
};

export type WidgetPrefType = {
  key: string;
  order: number;
  isvisible: number;
};

export type WorkflowActionType = {
  wfActionId: number;
  wfActionKey: string;
  wfActionLabel: string;
  wfActionIcon: string;
  wfActionColor: string;
  wfActionCategory: string;
  wfActionParams: any;
  wfActionAllowed?: boolean;
  wfActionMissing?: { menu: string; action: string | null }[];
};

export type WorkflowEdgeType = {
  wfEdgeId: number;
  wfId: number;
  wfEdgeSourceNodeId: number;
  wfEdgeTargetNodeId: number;
  wfEdgeLabel: string;
  wfEdgeKey: string | null;
  wfEdgeParams: any;
  wfEdgeConditions: any;
  wfEdgeSourceHandle?: string | null;
  wfEdgeTargetHandle?: string | null;
};

export type WorkflowNodeType = {
  wfNodeId: number;
  wfId: number;
  wfNodeKey: string | null;
  wfNodeNameKey?: string;
  wfNodeIconKey?: string;
  wfActionId: number;
  wfNodeParams: any;
  wfNodeUiPosition: any;
  wfEdges: WorkflowEdgeType[];
};

export type WorkflowType = {
  wfId: number;
  wfName: string;
  wfDescription?: string | null;
  wfCreatedAt: string;
  wfStatus: number;
  wfStatusName: string;
  wfNodes: WorkflowNodeType[];
  nodeCount?: number;
  lastRun?: WorkflowRunType | null;
  /** Segundos para el próximo disparo programado; null si no tiene. */
  nextRunIn?: number | null;
};

export type WorkflowRunStatus =
  | "running"
  | "waiting"
  | "completed"
  | "partial"
  | "failed"
  | "interrupted";

export type WorkflowRunStepType = {
  node: number;
  action: string;
  label: string;
  status: "ok" | "error" | "skipped" | "waiting";
  /** Rama que tomó el nodo: ok/error o una rama con nombre (each, done, case1...). */
  branch?: string;
  branchLabel?: string;
  /** Vuelta de un "Para cada" en la que corrió el paso. */
  iteration?: number;
  ms?: number;
  error?: string;
  output?: string;
};

/** Una corrida de workflow tal como la devuelve /workflows/get-executions. */
export type WorkflowRunType = {
  id: number;
  wfId: number;
  status: WorkflowRunStatus;
  /** Clave del trigger (recurrence-trigger, document-trigger...) o "manual". */
  trigger: string;
  triggerLabel: string;
  username: string;
  error: string;
  context: { document?: string; idor?: number; customer?: string } | null;
  startedat: string;
  secondsago: number;
  /** Segundos; null mientras corre. */
  duration: number | null;
  stepCount: number;
  errorCount: number;
  steps?: WorkflowRunStepType[];
};

export type WorkItemsClasifType =
  | "project"
  | "sprint"
  | "task"
  | "ticket"
  | "block"
  | string;

export type WorkItemMemberType = {
  iduser: number;
  idparty?: number;
  username?: string;
  name: string;
  profileimage?: string;
  role: "owner" | "collaborator" | "watcher";
};

export type WorkItemsType = {
  idwi: number;
  witype: WorkItemsClasifType;
  wititle: string;
  widescription?: string;
  wicode?: string;
  widocnumber?: string;
  wiidwidad?: number | null;
  wipriority?: number;
  wistatus?: number;
  wistatusname?: string;
  wiprogress?: number;
  widuedate?: string;
  wistartdate?: string;
  wienddate?: string;
  wiidproject?: number | null;
  wiidcmp?: number | null;
  wiblocktype?: string;
  wiclas?: string;
  wisubclas?: string;
  wimodule?: string;
  wimembers?: WorkItemMemberType[];
  wiimages?: string[];
  wiimagemimes?: string[];
  wiloggedseconds?: number;
  wirunningat?: string | null;
  parentTitle?: string;
  parentType?: WorkItemsClasifType;
  idchat?: number | null;
  wiidclas?: number | null;
  wiclasname?: string;
  wiclascolor?: string;
  wisprintnames?: string;
  wiprojectname?: string;
  wicmpname?: string;
  wicreatedat?: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// PUBLIC PORTAL (apesadmin-frontend/src/pages/Public*.tsx)
// ─────────────────────────────────────────────────────────────────────────────

export type PublicServiceKeyType =
  | "calendar"
  | "cfdi"
  | "ticket"
  | "account"
  | "chat"
  | "documents"
  | "forms"
  | "events"
  | "membership";

export type OpenMenuCodeType = Exclude<PublicServiceKeyType, "account">;

// Fila de open_menu (Configuración > Panel open)
export type OpenMenuItemType = {
  code: OpenMenuCodeType;
  label: string;
  order: number;
  status: number;
};

// Formulario listado en el panel open (respuesta de /open/get-portal-forms)
export type PublicPortalFormType = {
  code: string;
  name: string;
  description: string;
};

// Destino que el edge de ApesWeb inyecta en <meta name="apes-form"> en un dominio propio
export type PublicFormTargetType = {
  company: string;
  form: string;
  backend: PublicBackendDataType;
};

export type PublicPortalTargetType = {
  company: string;
  backend: PublicBackendDataType;
};

export type PublicNavItemType = {
  key: PublicServiceKeyType;
  // Clave i18n: la lista vive a nivel de módulo, fuera de cualquier componente,
  // así que la traduce quien la pinta.
  labelKey: string;
  icon: any;
  color: string;
  requiresAuth?: boolean;
};

export type PublicBackendDataType = {
  url: string;
  protocol: string;
};

// Perfil del usuario público (respuesta de /open/me y /open/update-profile)
export type PublicUserInfoType = {
  username: string;
  mail: string;
  name?: string;
  tel?: string;
};

// Entrada de expediente compartida (respuesta de /open/shared-record)
export type PublicSharedRecordType = {
  folio: string;
  date: string;
  name: string;
  plan: string;
  expires: string;
  fields: { label: string; value: string }[];
  files: { name: string; ext: string; url: string }[];
};

// Ticket en la lista del usuario público (respuesta de /open/my-tickets)
export type PublicTicketType = {
  wiid: number;
  wicode: string;
  widocnumber: number;
  wititle: string;
  wistatus: number;
  statusname: string;
  wiclas: string;
  wisubclas: string;
  wipriority: number;
  widescription: string;
  contactname: string | null;
  contactemail: string | null;
  contacttel: string | null;
  imagecount: number;
  createdat: string;
  updatedat: string;
  unread?: number;
};

// Mensaje de la conversación de un ticket (respuesta de /open/ticket-messages)
export type PublicTicketMessageType = {
  id: number;
  type: string;
  body: string | null;
  sender: string;
  isInternal?: boolean;
  createdat: string;
};

// Chat del portal público (respuesta de /open/my-chats y /open/start-ticket-chat)
export type PublicChatType = {
  idchat: number;
  idwi: number | null;
  title: string;
  status: number | null;
  lastmessage: string | null;
  lastmessageat: string | null;
  unread?: number;
};

// Evento/slot de calendario. Unifica el EventType de
// apesadmin-frontend/src/hooks/useCalendarEventModal.ts (re-exportado allí)
// y el de PublicCalendarForm. Forma laxa para mantener compatibilidad en ambos.
export type CalendarSlotEventType = {
  id: number;
  title: string;
  start: Date | string | null;
  end: Date | string | null;
  allDay?: boolean;
  resourceId?: number | null;
  original?: any;
  type?: string;
};

// Franja horaria disponible en PublicCalendarForm
export type PublicTimeSlotType = {
  time: string;
  available: boolean;
};

// ─────────────────────────────────────────────────────────────────────────────
// BIBLY (apesadmin-bibly/src/types/types.ts)
// ─────────────────────────────────────────────────────────────────────────────

export type BiblyExamOptionType = {
  text: string;
  correct: boolean;
};

export type BiblyExamQuestionType = {
  idexq: number;
  qrytitle: string;
  qrydescription: string;
  qrytype: "radio" | "checkbox" | "textarea";
  qrytime: number;
  qryvalue: number;
  qryfiles: string;
  options: BiblyExamOptionType[];
  answered?: number | null;
  answers?: any;
  next?: number | null;
  createdat?: string;
};

export type BiblyExamType = {
  idex: number;
  name: string;
  description: string;
  thumbnail: string;
  startdate: string | null;
  isactive: number;
  enddate: string | null;
  status: number;
  createdat: string;
  userstartdate?: string | null;
  availability?: ExamAvailabilityType;
  grade?: ExamGradeType;
  questions: BiblyExamQuestionType[];
};

// BiblyHubType — versión Bibly del hub (distinta a HubType del ERP)
export type BiblyHubType = {
  idhub: number;
  hubname: string;
  hubdescription: string;
  hubthumnail: string;
  hubcontent: HubContentType[]; // misma estructura que HubContentType del ERP
  hubAccess: boolean;
  hubprice: number;
};

export type CheckoutMetadata = {
  userId?: string | number;
  orderId?: string | number;
  productIds?: string;
  source?: string;
  [key: string]: any;
};

export type CommentType = {
  id: number;
  user: string;
  text: string;
  date: string;
  authorId: number;
};

export type ProductItem = {
  productId: string | number;
  name: string;
  description?: string;
  price: number;
  quantity: number;
  images?: string[];
  metadata?: Record<string, any>;
};

export type ProductSupplierLink = {
  idlinkps: number;
  idsupp: number;
  code_supp: string;
  name_supp: string;
  prodcode_ps: string;
};

export type ShopifyVariantType = {
  productId: string;
  variantId: string;
  inventoryItemId: string;
  sku: string;
  barcode: string;
  price: number;
  title: string;
  productTitle: string;
  variantTitle: string;
  productStatus: string;
  hasOnlyDefaultVariant: boolean;
  tracked: boolean;
};

export type ProductEcommerceLinkType = {
  idpel: number;
  idapi: number;
  idprod: number;
  extproductid: string;
  extvariantid: string;
  extinvitemid: string;
  sku: string;
  exttitle: string;
  syncedat: string | null;
  createdat: string;
};

export type ProductEcommerceStoreType = {
  idapi: number;
  provider: "shopify";
  shop: string;
  link: ProductEcommerceLinkType | null;
};

/** list = precio de una lista; fixed = precio propio. Ambos antes de impuestos. */
export type ProductEcommercePriceModeType = "list" | "fixed";

/** Configuración e-commerce ÚNICA del producto, para todos los canales. */
export type ProductEcommerceConfigType = {
  publish: boolean;
  pricemode: ProductEcommercePriceModeType;
  pricelist: number;
  price: number;
  slug: string;
  webdesc: string;
  featured: boolean;
  /** Se ofrece como tablero en Veta (necesita largo, ancho y espesor). */
  veta: boolean;
  /** Cubrecanto del tablero en Veta (idprod, 0 = sin cubrecanto). */
  vetaedge: number;
  /** Marca del tablero en Veta: clasificación type_clas = 'vetabrand' por nombre; "" = sin marca. */
  vetabrand: string;
  /** Se ofrece como módulo (mueble) en Veta, con su receta de piezas. Excluye a `veta`. */
  vetamodule: boolean;
  /** Cubrecanto del catálogo de Veta: se elige por lado y se vende por metro. Excluye a los otros dos. */
  vetabanding: boolean;
};

export type ProductEcommercePricingType = {
  /** Antes de impuestos. */
  base: number;
  taxFactor: number;
  /** Con impuestos, a 2 decimales: lo que ve el comprador. */
  final: number;
};

export type ProductEcommerceWebsiteReasonType =
  | ""
  | "not_published"
  | "catalog_disabled"
  | "filtered_family"
  | "filtered_company"
  | "no_price";

export type ProductEcommerceWebsiteChannelType = {
  idweb: number;
  name: string;
  url: string | null;
  productUrl: string | null;
  visible: boolean;
  reason: ProductEcommerceWebsiteReasonType;
};

export type ProductEcommerceInfoType = {
  config: ProductEcommerceConfigType;
  pricing: ProductEcommercePricingType | null;
  channels: { website: ProductEcommerceWebsiteChannelType[] };
  /** Receta del módulo de Veta (null si el producto no tiene). */
  vetaModule: VetaModuleRecipeType | null;
};

// ─────────────────────────────────────────────────────────────────────────────
// VETA: portal de pedidos para carpinteros (/api/open/veta)
// ─────────────────────────────────────────────────────────────────────────────

/** Lados de la pieza: l = largo, a = ancho. */
export type VetaEdgeKeyType = "l1" | "l2" | "a1" | "a2";

export type VetaEdgesType = Record<VetaEdgeKeyType, boolean>;

/** Cubrecanto (idprod) de cada lado con canto; ausente o 0 = el del tablero. */
export type VetaEdgeIdsType = Partial<Record<VetaEdgeKeyType, number>>;

/** Lados con canto enchapados a 45°. */
export type VetaMitersType = Partial<Record<VetaEdgeKeyType, boolean>>;

/** Producto con su precio con impuestos (lista de la conexión Veta). */
export type VetaPricedItemType = {
  id: number;
  code: string;
  name: string;
  unit: string;
  /** Precio por unidad con impuestos (lista de la conexión Veta). */
  price: number;
};

/** Cubrecanto; se cobra por metro. */
export type VetaEdgeType = VetaPricedItemType & {
  /** Ancho de la cinta en mm (0 = sin capturar: sirve para cualquier tablero). */
  width: number;
  /** Grosor de la cinta en mm; se descuenta de la medida de corte (0 = no se descuenta). */
  thickness: number;
  /** Foto del color (portada del producto). */
  image: string | null;
};

/** Medida a la que se corta una pieza: la final menos el grosor del cubrecanto. */
export type VetaCutSizeType = { length: number; width: number };

/** Tablero que el carpintero puede pedir. Medidas en mm. */
export type VetaMaterialType = {
  id: number;
  code: string;
  name: string;
  /** Marca (clasificación de Veta); "" = sin marca. */
  brand: string;
  length: number;
  width: number;
  thickness: number;
  unit: string;
  /** Precio por hoja con impuestos (lista de la conexión Veta). */
  price: number;
  edge: VetaEdgeType | null;
  /** Ligas firmadas temporales a las fotos del tablero (portada primero): color y veta. */
  images: string[];
};

/** Marca de tableros para el inicio de Veta (público, sin sesión). */
export type VetaBrandType = {
  name: string;
  /** Liga firmada temporal al logo; null = sin logo. */
  logo: string | null;
  /** Tableros (colores y grosores) de la marca. */
  colors: number;
  /** Portadas de algunos tableros de la marca. */
  images: string[];
};

export type VetaConfigType = {
  /** La maderería ya dio de alta la conexión Veta. */
  ready: boolean;
  /** Tiene Stripe conectado: el carpintero puede pagar en línea. */
  payments: boolean;
  currency: string;
  /** Aprovechamiento del tablero con que se estiman las hojas (0.85 = 85 %). */
  boardUsage: number;
  cutting: VetaCutSettingsType;
  /** Servicio de enchapado por metro, en los lados sin 45°; null = la maderería no lo cobra. */
  edging?: VetaPricedItemType | null;
  /** Servicio de enchapado a 45° por metro; null = la maderería no lo ofrece. */
  miter: VetaPricedItemType | null;
  /** Permite 45° en un largo y un ancho de la misma pieza; si no, solo en lados opuestos. */
  miterCorner?: boolean;
  /** Servicio de corte por pasada (cortes del plan); null = la maderería no lo cobra. */
  cut?: VetaPricedItemType | null;
  /** Etapas de producción visibles para el carpintero, en orden. */
  stages?: string[];
};

/** Ajustes de corte de la maderería (conexión Veta). Medidas en mm. */
export type VetaCutSettingsType = {
  /** Grosor del corte (disco o fresa). */
  kerf: number;
  /** Perfilado: se quita en una orilla a lo largo y una a lo ancho; 0 = sin perfilar. */
  trim: number;
  /** true = solo cortes de lado a lado (seccionadora); false = cortes interiores (CNC). */
  guillotine: boolean;
};

/** Pieza acomodada en la hoja: x sobre el largo del tablero, y sobre el ancho. */
export type VetaCutPlacementType = {
  /** Posición de la pieza en la lista de piezas capturadas del pedido. */
  piece: number;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Girada 90° respecto al largo del tablero. */
  rotated: boolean;
};

export type VetaCutRectType = { x: number; y: number; w: number; h: number };

/** Un corte de la seccionadora, en orden de trabajo. Medidas en mm sobre la hoja. */
export type VetaCutStepType = {
  /** x = transversal (atraviesa el ancho); y = longitudinal (sigue el largo). */
  axis: "x" | "y";
  /** Dónde queda la orilla de la pieza; el disco come de ahí en adelante. */
  at: number;
  from: number;
  to: number;
  /** Medida del tope: lo que mide la tira o pieza que se separa. */
  size: number;
  piece: number;
};

export type VetaCutSheetType = {
  /** Hojas con este mismo acomodo. */
  count: number;
  /** Área de piezas ÷ área de la hoja (0–1). */
  usage: number;
  /**
   * Pasadas de corte de una hoja: seccionadora = cortes de lado a lado; CNC =
   * tramos rectos. Con perfilado suma sus 2 cortes. Planes anteriores no lo traen.
   */
  cuts?: number;
  placements: VetaCutPlacementType[];
  remainders: VetaCutRectType[];
  /** Solo seccionadora y sin los del perfilado; planes anteriores no lo traen. */
  steps?: VetaCutStepType[];
};

export type VetaCutMaterialPlanType = {
  materialId: number;
  length: number;
  width: number;
  boards: number;
  usage: number;
  /** Pasadas de corte de todas las hojas del material. */
  cuts?: number;
  sheets: VetaCutSheetType[];
};

/** Plan de corte de las piezas capturadas (los módulos no se optimizan). */
export type VetaCutPlanType = {
  settings: VetaCutSettingsType;
  materials: VetaCutMaterialPlanType[];
  /** Medida de corte de cada pieza, en el orden de las piezas (planes anteriores no la traen). */
  cuts?: VetaCutSizeType[];
  /** Huella de piezas, ajustes y resultado: el pedido se rechaza si ya no coincide. */
  key: string;
};

export type VetaPieceType = {
  /** Tablero (idprod) del que sale la pieza: un pedido puede mezclar materiales. */
  materialId: number;
  label: string;
  length: number;
  width: number;
  quantity: number;
  edges: VetaEdgesType;
  /** Cubrecanto por lado; sin él, todos los lados llevan el del tablero. */
  edgeIds?: VetaEdgeIdsType;
  miters?: VetaMitersType;
  grain: boolean;
  /** Módulo (idprod) del que sale la pieza; 0 o ausente = pieza capturada a mano. */
  moduleId?: number;
  /** Medidas y opciones del módulo: distingue dos módulos iguales de distinto tamaño. */
  moduleNote?: string;
  /** Medida de corte; solo en el despiece de un pedido ya creado. */
  cut?: VetaCutSizeType;
};

/** Módulo que el carpintero compra en una pieza: el despiece no se le muestra. */
export type VetaOrderModuleInputType = {
  moduleId: number;
  quantity: number;
  /** Medidas que eligió el carpintero (módulos de SketchUp; longitudes en mm). */
  params?: VetaModuleParamValuesType;
};

/** Hojas completas, sin corte. */
export type VetaOrderSheetInputType = {
  materialId: number;
  quantity: number;
};

/** Metros de cubrecanto suelto (el carpintero lo aplica). */
export type VetaOrderEdgeInputType = {
  edgeId: number;
  meters: number;
};

export type VetaOrderInputType = {
  /** Id del borrador en el navegador: un reintento no duplica el pedido. */
  draftId: string;
  name: string;
  pieces: VetaPieceType[];
  modules?: VetaOrderModuleInputType[];
  sheets?: VetaOrderSheetInputType[];
  edgeMeters?: VetaOrderEdgeInputType[];
  /** Llave del plan optimizado que vio el carpintero. */
  planKey?: string;
  /** Cocinas del planificador de las que salieron los módulos. */
  kitchenIds?: number[];
};

/** Módulo del catálogo de Veta. Medidas comerciales en mm. */
export type VetaModuleType = {
  id: number;
  code: string;
  name: string;
  /** Clasificación type_clas = 'vetamodule' por nombre; "" = sin categoría. */
  category: string;
  description: string;
  width: number;
  height: number;
  depth: number;
  /** Liga firmada temporal a la imagen principal del producto. */
  image: string | null;
  /** Todas las fotos (portada primero), para verlas en grande. */
  images: string[];
  /** Precio por módulo con impuestos (material consumido, lista de la conexión Veta). */
  price: number;
  /** Medidas que puede cambiar el carpintero; el precio de arriba es con sus valores. */
  params?: VetaModulePublicParamType[];
  /** "render" = se muestra el render 3D en lugar de las fotos. */
  view?: VetaModuleViewType;
  /** Qué mueble es en el planificador de cocina; ausente = no se ofrece ahí. */
  role?: VetaKitchenRoleType;
};

/** Pieza o herraje del render 3D: caja de size (mm) en sus ejes, colocada con matrix. */
export type VetaModuleSceneBoxType = {
  kind: "part" | "hardware";
  /** mm a lo largo de los ejes x, y, z de la pieza. */
  size: [number, number, number];
  /** Matriz 4×4 por columnas (mm), de la pieza al módulo; z hacia arriba como en SketchUp. */
  matrix: number[];
  /** Tablero cuya foto pinta la pieza (0 = color plano). */
  boardId: number;
  /** Color de respaldo "#rrggbb". */
  color: string;
};

export type VetaModuleSceneType = {
  moduleId: number;
  width: number;
  height: number;
  depth: number;
  boxes: VetaModuleSceneBoxType[];
};

/** Parámetro de un módulo que el carpintero cambia en Veta. Longitudes en mm. */
export type VetaModulePublicParamType = {
  key: string;
  title: string;
  kind: "length" | "number" | "list";
  value: number | string;
  min: number | null;
  max: number | null;
  /** Solo las opciones que permite la maderería. */
  options?: { label: string; value: string }[];
  /** Medida del módulo que cambia este parámetro. */
  dim?: "width" | "height" | "depth";
  /** Acabado: las opciones son colores ligados a un tablero. */
  finish?: boolean;
};

export type VetaModuleQuoteInputType = {
  moduleId: number;
  params?: VetaModuleParamValuesType;
};

/** Precio de un módulo con las medidas del carpintero (lo calcula el servidor). */
export type VetaModuleQuoteType = {
  moduleId: number;
  /** Por módulo con impuestos; 0 si no está disponible o no se puede fabricar. */
  price: number;
  ready: boolean;
  width: number;
  height: number;
  depth: number;
  /** Parámetros fuera de rango o no permitidos. */
  invalid: string[];
  /** Configuración como queda en la partida del pedido ("" = medidas de catálogo). */
  note: string;
};

/* Planificador de cocina de Veta. Medidas en mm; los muros van de izquierda a derecha vistos desde adentro. */

export type VetaKitchenRoleType =
  | "base"
  | "base_sink"
  | "base_stove"
  | "corner_base"
  | "filler_base"
  | "wall"
  | "wall_hood"
  | "corner_wall"
  | "filler_wall"
  | "tower";

export type VetaKitchenRowType = "base" | "wall" | "tower";

/** stove = estufa de piso (deja su hueco); cooktop = parrilla sobre un mueble. */
export type VetaKitchenOpeningKindType =
  | "door"
  | "window"
  | "column"
  | "sink"
  | "stove"
  | "cooktop"
  | "fridge"
  | "dishwasher";

export type VetaKitchenWallType = {
  id: string;
  length: number;
  height: number;
  /** false = "Acomodar" no le pone alacenas. */
  upper: boolean;
};

/** Isla: una línea a la que se pegan los muebles por un lado o por los dos, como si fuera un muro. */
export type VetaKitchenIslandType = {
  /** Lado del frente: sus muebles lo llevan en wallId. */
  id: string;
  /** Lado de atrás; ausente = solo lleva muebles por el frente. */
  backId?: string;
  /** Inicio de la línea en planta: x a lo largo del muro A, z hacia adentro. */
  x: number;
  z: number;
  length: number;
  /** Cuartos de vuelta a la derecha; 0 = el frente ve hacia donde ve el muro A. */
  turn: number;
  /** Lo que sale la cubierta por atrás, para usarla de barra. */
  overhang: number;
};

export type VetaKitchenOpeningType = {
  id: string;
  wallId: string;
  kind: VetaKitchenOpeningKindType;
  /** Desde el inicio del muro. */
  from: number;
  width: number;
  height: number;
  /** Altura del piso a su orilla de abajo. */
  sill: number;
};

export type VetaKitchenPlacementType = {
  id: string;
  wallId: string;
  moduleId: number;
  params?: VetaModuleParamValuesType;
  from: number;
  /** Lo puso el carpintero: "Acomodar" no lo mueve. */
  locked: boolean;
};

export type VetaKitchenType = {
  id: number;
  name: string;
  /** 1 = lineal, 2 = en L, 3 = en U: cada muro empieza en la esquina donde termina el anterior. */
  walls: VetaKitchenWallType[];
  island?: VetaKitchenIslandType;
  openings: VetaKitchenOpeningType[];
  placements: VetaKitchenPlacementType[];
  /** Altura del piso a la que van las alacenas. */
  wallBottom: number;
  /** Holgura contra los muros de los extremos. */
  sideGap: number;
  /** Acabado de toda la cocina: título del acabado → color. */
  finishes: Record<string, string>;
};

/** Módulo ya resuelto por el servidor en su lugar. */
export type VetaKitchenItemType = VetaKitchenPlacementType & {
  role: VetaKitchenRoleType;
  row: VetaKitchenRowType;
  bottom: number;
  width: number;
  height: number;
  depth: number;
  /** Por módulo con impuestos. */
  price: number;
  /** false = ya no se ofrece o sus medidas no se pueden fabricar. */
  ready: boolean;
  note: string;
};

/**
 * gap = hueco sin mueble; uncovered = la tarja o parrilla quedó sin mueble; missingRole = la maderería no
 * ofrece ese mueble; corner = esquina sin mueble; narrow = el mueble es más angosto que la tarja o parrilla;
 * islandClash = la isla se encima con muebles o muros; aisle = queda poco paso (width = lo que queda).
 */
export type VetaKitchenIssueCodeType =
  | "outside"
  | "overlap"
  | "blocked"
  | "tooTall"
  | "unavailable"
  | "gap"
  | "uncovered"
  | "missingRole"
  | "corner"
  | "cornerDoor"
  | "narrow"
  | "islandClash"
  | "aisle";

export type VetaKitchenIssueType = {
  code: VetaKitchenIssueCodeType;
  /** error = así no se puede instalar; warning = conviene revisarlo. */
  level: "error" | "warning";
  wallId: string;
  row: VetaKitchenRowType;
  from: number;
  width: number;
  placementId?: string;
  openingId?: string;
  role?: VetaKitchenRoleType;
};

export type VetaKitchenPlanType = {
  /** Como quedan guardados: con "Acomodar" son los nuevos. */
  placements: VetaKitchenPlacementType[];
  /** Mismo orden que `placements`, con el acabado de la cocina ya aplicado en `params`. */
  items: VetaKitchenItemType[];
  issues: VetaKitchenIssueType[];
  /** Con impuestos. */
  total: number;
};

export type VetaKitchenSummaryType = {
  id: number;
  name: string;
  walls: number;
  island: boolean;
  modules: number;
  updatedat: string;
  /** Pedido que salió de esta cocina. */
  order: { id: number; folio: string } | null;
};

/**
 * Pieza de la receta de un módulo (ERP). Largo y ancho son fórmulas en mm con
 * A (ancho), H (alto), P (fondo) del módulo y T (espesor del tablero).
 */
export type VetaModulePieceInputType = {
  label: string;
  boardId: number;
  quantity: number;
  length: string;
  width: string;
  edges: VetaEdgesType;
  grain: boolean;
};

/** manual = piezas con fórmulas A/H/P/T; sketchup = módulo dinámico importado de SketchUp. */
export type VetaModuleEngineType = "manual" | "sketchup";

export type VetaModuleRecipeType = {
  category: string;
  /** Función en el planificador de cocina; "" = no se ofrece ahí. */
  kitchenRole?: VetaKitchenRoleType | "";
  width: number;
  height: number;
  depth: number;
  pieces: VetaModulePieceInputType[];
  engine?: VetaModuleEngineType;
  spec?: VetaModuleSpecType | null;
};

export type VetaDcUnitType =
  | "INCHES"
  | "CENTIMETERS"
  | "MILLIMETERS"
  | "FEET"
  | "METERS";

/** Atributo de un componente dinámico; las longitudes van en pulgadas, como en SketchUp. */
export type VetaDcAttrType = {
  value: string | number | boolean | null;
  formula?: string;
  length?: boolean;
  units?: VetaDcUnitType;
  access?: "TEXTBOX" | "LIST" | "VIEW" | "NONE";
  label?: string;
  /** [etiqueta, valor] de las listas. */
  options?: [string, string][];
};

/** Componente del módulo importado de SketchUp (solo lo que afecta al despiece). */
export type VetaDcNodeType = {
  /** Ruta estable del componente dentro del módulo ("" = el módulo). */
  slot: string;
  name: string;
  dcName: string;
  definition: string;
  units: VetaDcUnitType;
  material: string;
  hidden: boolean;
  /** Caja del componente en pulgadas (x, y, z). */
  size: [number, number, number];
  /** Posición en el padre (pulgadas) al exportar; sin ella no hay render 3D. */
  origin?: [number, number, number];
  /** Ejes x, y, z del componente en el padre, sin escala (9 números). */
  axes?: number[];
  /** Esquina mínima de la geometría como fracción de size. */
  offset?: [number, number, number];
  attrs: Record<string, VetaDcAttrType>;
  children: VetaDcNodeType[];
};

export type VetaDcParamKindType = "length" | "number" | "list" | "text";

/** Parámetro del módulo (atributo editable en SketchUp). Longitudes en mm. */
export type VetaModuleParamType = {
  key: string;
  /** Etiqueta en SketchUp. */
  label: string;
  kind: VetaDcParamKindType;
  /** Valor por omisión. */
  value: number | string;
  options?: { label: string; value: string }[];
  /** Lo cambia el carpintero en Veta. */
  exposed: boolean;
  /** Nombre que ve el carpintero (vacío = la etiqueta de SketchUp). */
  title: string;
  min: number | null;
  max: number | null;
  /** Valores de la lista (o colores, en los acabados) que puede elegir el carpintero (vacío = todos). */
  allowed: string[];
  /** Solo texto: espesores (mm) de las piezas que pinta; con ellos es un acabado. */
  thicknesses?: number[];
};

/** Pieza del módulo (por su ruta) y cómo entra al despiece. */
export type VetaModulePartConfigType = {
  slot: string;
  include: boolean;
  edges: VetaEdgesType;
  grain: boolean;
};

/** Herraje (tipo de componente) y el producto con que se cobra; 0 = no se cobra. */
export type VetaModuleHardwareConfigType = {
  key: string;
  productId: number;
  factor: number;
};

/** Color de SketchUp con su espesor → tablero de Veta. */
export type VetaModuleColorBoardType = {
  color: string;
  thickness: number;
  boardId: number;
};

export type VetaModuleSourceType = {
  file: string;
  model: string;
  /** Módulo elegido dentro del archivo. */
  root: string;
  sketchup: string;
  exportedAt: string;
  importedAt: string;
  /** % de valores iguales a los que calculó SketchUp (null = no había qué comparar). */
  match: number | null;
};

/** Qué ve el carpintero en Veta: las fotos del producto o el render 3D del módulo. */
export type VetaModuleViewType = "image" | "render";

export type VetaModuleSpecType = {
  version: 1;
  root: VetaDcNodeType;
  params: VetaModuleParamType[];
  parts: VetaModulePartConfigType[];
  hardware: VetaModuleHardwareConfigType[];
  colors: VetaModuleColorBoardType[];
  source: VetaModuleSourceType;
  view?: VetaModuleViewType;
  /** Color RGB de cada material de SketchUp que usa el módulo. */
  materials?: Record<string, [number, number, number]>;
};

export type VetaDcCheckMismatchType = {
  path: string;
  attr: string;
  expected: string;
  got: string;
};

export type VetaDcCheckBucketType = { checked: number; matched: number };

/** Motor contra los valores que calculó SketchUp en la exportación. */
export type VetaDcCheckType = {
  dims: VetaDcCheckBucketType;
  formulas: VetaDcCheckBucketType;
  copies: VetaDcCheckBucketType;
  /** Posición de cada componente contra la de SketchUp (vacío en exportaciones sin posiciones). */
  positions?: VetaDcCheckBucketType;
  mismatches: VetaDcCheckMismatchType[];
  issues: number;
};

export type VetaModuleImportType = {
  roots: { index: number; name: string; nodes: number }[];
  root: number;
  /** Con la configuración anterior conservada y sugerencias para lo nuevo. */
  spec: VetaModuleSpecType;
  check: VetaDcCheckType;
  /** Medidas del módulo con los valores por omisión (mm). */
  width: number;
  height: number;
  depth: number;
};

/** Parámetros con que se calcula un módulo de SketchUp (longitudes en mm). */
export type VetaModuleParamValuesType = Record<string, number | string>;

/**
 * formula = fórmula inválida; board = tablero no ofrecido en Veta; fit = no cabe; edge = sin cubrecanto;
 * size = medida ≤ 0; unmapped = color sin tablero; thickness = el tablero no tiene ese espesor.
 */
export type VetaModuleIssueType =
  | ""
  | "formula"
  | "board"
  | "fit"
  | "edge"
  | "size"
  | "unmapped"
  | "thickness";

/** Pieza que resultó del módulo de SketchUp con ciertos parámetros (mm). */
export type VetaModulePreviewPartType = {
  slot: string;
  label: string;
  length: number;
  width: number;
  thickness: number;
  quantity: number;
  color: string;
  boardId: number;
  issue: VetaModuleIssueType;
};

export type VetaModulePreviewHardwareType = {
  key: string;
  label: string;
  quantity: number;
  productId: number;
};

export type VetaModulePreviewPieceType = {
  index: number;
  length: number | null;
  width: number | null;
  issue: VetaModuleIssueType;
};

export type VetaModulePreviewLineType = {
  id: number;
  code: string;
  name: string;
  unit: string;
  /** Hojas (fracción), metros o cantidad del accesorio. */
  quantity: number;
  /** Antes de impuestos. */
  cost: number;
};

export type VetaModulePreviewType = {
  pieces: VetaModulePreviewPieceType[];
  boards: VetaModulePreviewLineType[];
  edges: VetaModulePreviewLineType[];
  /** Pestaña Materiales del producto (herrajes, accesorios). */
  accessories: VetaModulePreviewLineType[];
  /** Costo por módulo antes de impuestos. */
  cost: number;
  /** Sin problemas y con al menos una pieza: aparece en Veta. */
  ready: boolean;
  /** Hay una conexión Veta (sin ella no hay lista de precios). */
  connected: boolean;
  /** Solo módulos de SketchUp. */
  parts?: VetaModulePreviewPartType[];
  hardware?: VetaModulePreviewHardwareType[];
  /** Fórmulas que no se pudieron resolver (se usó el valor guardado). */
  warnings?: number;
};

/** pending = por pagar, partial = con abono, paid = pagado. */
export type VetaPaymentStatusType = "pending" | "partial" | "paid";

export type VetaOrderStatusType = "active" | "billed" | "cancelled";

export type VetaOrderLineType = {
  code: string;
  name: string;
  unit: string;
  quantity: number;
  /** Importe con impuestos. */
  total: number;
  /** Observación de la partida (hojas sin corte, cubrecanto suelto). */
  note: string;
};

export type VetaOrderSummaryType = {
  id: number;
  folio: string;
  name: string;
  date: string;
  /** Nombres de los tableros de las piezas capturadas, separados por coma. */
  material: string;
  /** Piezas capturadas a mano (las de los módulos no cuentan). */
  pieces: number;
  /** Módulos comprados (suma de cantidades). */
  modules: number;
  total: number;
  /** Saldo con impuestos; si ya se facturó, el de la factura. */
  due: number;
  currency: string;
  status: VetaOrderStatusType;
  payment: VetaPaymentStatusType;
  /** null = el pedido no está en producción. */
  production?: VetaProductionType | null;
};

/** paid, received, ready y delivered son hitos fijos; stage = etapa pública de la maderería. */
export type VetaProductionStageKeyType =
  | "paid"
  | "received"
  | "stage"
  | "ready"
  | "delivered";

export type VetaProductionType = {
  stages: { key: VetaProductionStageKeyType; name: string; done: boolean }[];
  cancelled: boolean;
};

/** Tablero usado en un pedido (detalle y despiece). Medidas en mm. */
export type VetaOrderMaterialType = {
  id: number;
  code: string;
  name: string;
  length: number;
  width: number;
  thickness: number;
};

export type VetaProductRefType = {
  id: number;
  code: string;
  name: string;
};

/** Cubrecanto del despiece; medidas de la cinta en mm. */
export type VetaEdgeRefType = VetaProductRefType & {
  width: number;
  thickness: number;
};

export type VetaOrderDetailType = VetaOrderSummaryType & {
  lines: VetaOrderLineType[];
  /** En el orden en que aparecen en el despiece. */
  materials: VetaOrderMaterialType[];
  /** Cubrecantos que aparecen en `cutlist[].edgeIds`. */
  edges: VetaEdgeRefType[];
  cutlist: VetaPieceType[];
  /** Pedidos anteriores al optimizador no traen plan. */
  plan: VetaCutPlanType | null;
};

/** Módulo del despiece en el ERP (código para la columna Módulo). */
export type VetaOrderModuleRefType = VetaProductRefType;

/** Herraje o accesorio que lleva un módulo del pedido, para surtirlo en el taller. */
export type VetaOrderPartType = {
  moduleId: number;
  moduleNote: string;
  id: number;
  code: string;
  name: string;
  unit: string;
  /** De todos los módulos iguales del pedido. */
  quantity: number;
};

export type VetaOrderCutlistType = {
  materials: VetaOrderMaterialType[];
  pieces: VetaPieceType[];
  modules: VetaOrderModuleRefType[];
  /** Cubrecantos que aparecen en `pieces[].edgeIds`. */
  edges: VetaEdgeRefType[];
  parts: VetaOrderPartType[];
  /** El índice de cada pieza del plan apunta a las piezas sin módulo, en orden. */
  plan: VetaCutPlanType | null;
};

/** Cortes en caja: catálogo de Veta; ready = false si no hay conexión Veta. */
export type PosVetaCatalogType = {
  ready: boolean;
  config: VetaConfigType | null;
  materials: VetaMaterialType[];
  edges: VetaEdgeType[];
};

/** Partida que sale de los cortes; la caja le pone el precio de su lista. */
export type PosVetaQuoteLineType = {
  kind: "board" | "edge" | "edging" | "miter" | "cut";
  idprod: number;
  code: string;
  name: string;
  idunit: number;
  unit: string;
  /** Hojas, metros o cortes, en la unidad base del producto. */
  quantity: number;
};

export type PosVetaQuoteType = {
  plan: VetaCutPlanType;
  /** Piezas con el cubrecanto de cada lado resuelto y su medida de corte. */
  pieces: VetaPieceType[];
  lines: PosVetaQuoteLineType[];
};

/** Lo que manda la caja con el ticket para guardar despiece y plan. */
export type PosVetaCutsInputType = {
  pieces: VetaPieceType[];
  planKey: string;
};

export type VetaCheckoutType = {
  url: string;
  sessionId: string;
};

/**
 * Pagar y enviar: el pedido se crea hasta que Stripe confirma el pago. Si el
 * borrador ya se había pagado, `order` trae el pedido y no hay liga de pago.
 */
export type VetaOrderCheckoutType = {
  order: VetaOrderSummaryType | null;
  url: string;
  sessionId: string;
};

/** paid = pedido creado; pending = Stripe aún no cobra; expired = la sesión venció. */
export type VetaOrderCheckoutStatusType = "paid" | "pending" | "expired";

export type VetaOrderCheckoutResultType = {
  status: VetaOrderCheckoutStatusType;
  draftId: string;
  order: VetaOrderSummaryType | null;
};

// ─────────────────────────────────────────────────────────────────────────────
// EVENTOS Y BOLETAJE (ERP features/events + páginas públicas de compra)
// Fechas: "YYYY-MM-DDTHH:mm" en la zona horaria del sistema.
// ─────────────────────────────────────────────────────────────────────────────

/** 1 activo, 2 venta cerrada, -2 cancelado. */
export type EventStatusType = 1 | 2 | -2;

export type EventBookingSourceType = "web" | "free" | "manual" | "courtesy";

/** 7 pendiente de pago, 1 confirmada, 0 expirada, -2 cancelada. */
export type EventBookingStatusType = 7 | 1 | 0 | -2;

export type EventScanResultType =
  | "ok"
  | "used"
  | "invalid"
  | "cancelled"
  | "otherevent"
  | "pending"
  | "undo";

export type EventTicketTypeType = {
  /** 0 = categoría nueva. */
  id: number;
  name: string;
  description: string;
  /** Precio unitario, antes de impuestos. */
  price: number;
  /** Lo que paga el comprador: precio + impuestos (lo calcula el servidor). */
  gross?: number;
  /** Impuestos de la categoría (taxporc null = no aplica). */
  taxes?: TaxType[];
  /** 0 = sin tope propio (solo el del evento). */
  capacity: number;
  /** 0 = el máximo por compra del evento. */
  maxPerOrder: number;
  salesStart: string | null;
  salesEnd: string | null;
  /** false = solo cortesía o venta manual. */
  isPublic: boolean;
  /** Producto existente con el que entra a la nota (obligatorio). */
  idprod: number;
  productName?: string;
  order: number;
  sold?: number;
  held?: number;
};

/** Datos con los que entran las notas de venta del evento. */
export type EventSaleSettingsType = {
  idcmp: number;
  idwh: number;
  doccode: string;
  idagent: number;
  idproject: number;
  pricelist: number;
  idaccount: number;
  clas: string;
  subclas: string;
  idmail: number;
  cvesat: string;
  unisat: string;
  idtax: number;
  currency: string;
};

export type EventType = EventSaleSettingsType & {
  id: number;
  uuid: string;
  slug: string;
  name: string;
  summary: string;
  descriptionHtml: string;
  /** Ruta en el bucket; imageUrl es la liga firmada para mostrarla. */
  image: string;
  imageUrl: string;
  startsAt: string | null;
  endsAt: string | null;
  venue: string;
  address: string;
  mapUrl: string;
  /** 0 = sin tope. */
  capacity: number;
  maxPerOrder: number;
  salesStart: string | null;
  salesEnd: string | null;
  idweb: number;
  publish: boolean;
  status: EventStatusType;
  ticketTypes: EventTicketTypeType[];
  /** Liga pública de compra (vacía si no se puede armar). */
  publicUrl: string;
};

export type EventInputType = Omit<
  EventType,
  "id" | "uuid" | "imageUrl" | "publicUrl" | "status"
> & { removeImage?: boolean };

export type EventListItemType = {
  id: number;
  slug: string;
  name: string;
  startsAt: string | null;
  venue: string;
  publish: boolean;
  status: EventStatusType;
  capacity: number;
  sold: number;
  courtesies: number;
  checkedIn: number;
  revenue: number;
  currency: string;
};

export type EventBookingRowType = {
  id: number;
  source: EventBookingSourceType;
  status: EventBookingStatusType;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  total: number;
  currency: string;
  tickets: number;
  idor: number;
  folio: string;
  createdAt: string;
  confirmedAt: string | null;
  sentAt: string | null;
};

export type EventTicketRowType = {
  id: number;
  number: number;
  folio: string;
  idett: number;
  ticketType: string;
  attendeeName: string;
  attendeeEmail: string;
  idebk: number;
  buyerName: string;
  source: EventBookingSourceType;
  status: EventBookingStatusType;
  checkedIn: boolean;
  checkedInAt: string | null;
};

export type EventScanRowType = {
  id: number;
  result: EventScanResultType;
  idtkt: number;
  folio: string;
  ticketType: string;
  attendeeName: string;
  userName: string;
  createdAt: string;
};

export type EventSummaryType = {
  capacity: number;
  sold: number;
  courtesies: number;
  held: number;
  checkedIn: number;
  revenue: number;
  currency: string;
  byType: {
    idett: number;
    name: string;
    capacity: number;
    sold: number;
    courtesies: number;
    checkedIn: number;
    revenue: number;
  }[];
};

export type EventCheckinResponseType = {
  result: EventScanResultType;
  ticket: {
    id: number;
    folio: string;
    ticketType: string;
    attendeeName: string;
    buyerName: string;
    checkedInAt: string | null;
  } | null;
  /** Evento al que pertenece el boleto cuando result = "otherevent". */
  otherEventName?: string;
  counts: { checkedIn: number; issued: number };
};

export type EventAttendeeInputType = { name: string; email: string };

/** Cortesía o venta manual desde el ERP. */
export type EventIssueInputType = {
  items: {
    idett: number;
    quantity: number;
    attendees?: EventAttendeeInputType[];
  }[];
  buyer: { idparty: number; name: string; email: string; phone: string };
  /** Solo venta manual. */
  payform?: string;
  idaccount?: number;
  reference?: string;
  obs?: string;
  send: boolean;
};

// Público (página de compra, Mis boletos, boleto)

export type PublicEventTicketTypeType = {
  id: number;
  name: string;
  description: string;
  price: number;
  /** null = sin tope visible. */
  available: number | null;
  soldOut: boolean;
  onSale: boolean;
  maxPerOrder: number;
  salesStart: string | null;
  salesEnd: string | null;
};

export type PublicEventSaleStateType =
  | "onsale"
  | "soon"
  | "ended"
  | "soldout"
  | "cancelled";

export type PublicEventType = {
  slug: string;
  name: string;
  summary: string;
  descriptionHtml: string;
  imageUrl: string;
  startsAt: string | null;
  endsAt: string | null;
  venue: string;
  address: string;
  mapUrl: string;
  currency: string;
  maxPerOrder: number;
  saleState: PublicEventSaleStateType;
  payments: boolean;
  /** Nombre comercial de la empresa que organiza. */
  organizer: string;
  ticketTypes: PublicEventTicketTypeType[];
};

export type PublicEventListItemType = {
  slug: string;
  name: string;
  summary: string;
  imageUrl: string;
  startsAt: string | null;
  venue: string;
  minPrice: number | null;
  currency: string;
  saleState: PublicEventSaleStateType;
};

export type EventBookInputType = {
  /** Id del borrador en el navegador: un reintento no duplica la compra. */
  draftId: string;
  buyer: { name: string; email: string; phone: string };
  items: {
    idett: number;
    quantity: number;
    attendees?: EventAttendeeInputType[];
  }[];
  returnUrl: string;
};

export type EventBookResultType = {
  status: "checkout" | "confirmed";
  checkoutUrl?: string;
  bookingToken: string;
};

export type PublicEventTicketStatusType =
  | "valid"
  | "used"
  | "pending"
  | "expired"
  | "cancelled";

export type PublicEventTicketType = {
  token: string;
  folio: string;
  ticketType: string;
  attendeeName: string;
  attendeeEmail: string;
  status: PublicEventTicketStatusType;
  checkedInAt: string | null;
};

export type PublicEventBookingType = {
  token: string;
  status: "pending" | "confirmed" | "expired" | "cancelled";
  event: {
    slug: string;
    name: string;
    startsAt: string | null;
    endsAt: string | null;
    venue: string;
    address: string;
    mapUrl: string;
    imageUrl: string;
  };
  buyerName: string;
  buyerEmail: string;
  total: number;
  currency: string;
  /** Datos para la autofactura de la nota (null si fue gratis o cortesía). */
  invoice: { folio: string; token: string } | null;
  tickets: PublicEventTicketType[];
  canEditAttendees: boolean;
};

export type PublicEventSingleTicketType = PublicEventTicketType & {
  event: PublicEventBookingType["event"];
};

/** Lo que el edge de ApesWeb inyecta en <meta name="apes-event">. */
export type PublicEventTargetType = {
  company: string;
  event: string;
  backend: PublicBackendDataType;
};

// ─────────────────────────────────────────────────────────────────────────────
// PÁGINA WEB: blog y catálogo
// ─────────────────────────────────────────────────────────────────────────────

export type WebsiteAssetRefType = { assetId: string; alt: string; url?: string };

export type WebsitePostStateType = "draft" | "published";

export type WebsitePostType = {
  id: number;
  idweb: number;
  slug: string;
  title: string;
  excerpt: string;
  bodyHtml: string;
  cover: WebsiteAssetRefType | null;
  seoTitle: string;
  seoDescription: string;
  author: string;
  state: WebsitePostStateType;
  publishedAt: string | null;
  updatedAt: string;
  url: string | null;
};

export type WebsiteAnnouncementFormatType = "bar" | "banner" | "card";
export type WebsiteAnnouncementToneType = "primary" | "accent" | "neutral";
export type WebsiteAnnouncementPhaseType = "draft" | "scheduled" | "active" | "expired";

export type WebsiteAnnouncementType = {
  id: number;
  idweb: number;
  slug: string;
  format: WebsiteAnnouncementFormatType;
  title: string;
  text: string;
  tag: string;
  bodyHtml: string;
  image: WebsiteAssetRefType | null;
  imageOnly: boolean;
  buttonLabel: string;
  buttonUrl: string;
  tone: WebsiteAnnouncementToneType;
  /** YYYY-MM-DD, en la zona horaria del sistema; endsOn cuenta completo. */
  startsOn: string | null;
  endsOn: string | null;
  showValidity: boolean;
  order: number;
  state: WebsitePostStateType;
  phase: WebsiteAnnouncementPhaseType;
  updatedAt: string;
  url: string | null;
};

/** Vacío = todas las familias / empresas. */
export type WebsiteCatalogConfigType = { families: number[]; companies: number[] };

export type WebsiteSyncStateType = {
  at: string | null;
  running: boolean;
  products: number;
  posts: number;
  uploaded: number;
  progress: { done: number; total: number } | null;
  error: string | null;
};

export type WebsiteCatalogInfoType = {
  config: WebsiteCatalogConfigType;
  sync: WebsiteSyncStateType;
  publishableCount: number;
  enabled: boolean;
};

// ─────────────────────────────────────────────────────────────────────────────
// REPORTS
// ─────────────────────────────────────────────────────────────────────────────

export type AggregationOperation =
  | "sum"
  | "avg"
  | "count"
  | "count_distinct"
  | "min"
  | "max";

export type BarConfig = {
  dataKey: string;
  fill: string;
  name: string;
  stackId?: string;
};

// Columna virtual calculada fila por fila antes de agrupar.
// expression usa [Nombre de columna]: "[Total] - [Costo]"
export type CalculatedColumn = {
  name: string;
  expression: string;
};

export type ChartAggregation = {
  column: string;
  // "formula": se calcula después de agrupar a partir de otras series
  operation: AggregationOperation | "formula";
  label: string;
  expression?: string; // solo formula: "[Ingresos] - [Gastos]"
  hidden?: boolean; // serie auxiliar (se calcula pero no se dibuja)
  rowFilter?: RowFilter[]; // filtro propio de la serie
};

// Serie de un gráfico combinado (barras + líneas, eje izquierdo/derecho)
export type ComposedSeriesConfig = {
  dataKey: string;
  name: string;
  color: string;
  kind: "bar" | "line" | "area";
  yAxis?: "left" | "right";
};

export type ChartConfig = {
  xAxisKey: string;
  bars?: BarConfig[];
  lines?: LineConfig[];
  radars?: RadarConfig[];
  series?: ComposedSeriesConfig[]; // type "composed"
  dataKey?: string;
  nameKey?: string;
  layout?: "horizontal" | "vertical"; // vertical = barras horizontales
  stacked?: boolean;
  valueFormat?: ValueFormat;
  band?: { low: string; high: string; name: string };
  bridge?: boolean;
};

export type ChartCustomGroup = {
  name: string;
  columns: string[];
  operation: AggregationOperation;
};

export type ChartDataConfig = {
  groupBy: GroupByType;
  dateColumn?: string;
  groupColumn?: string;
  groupColumns?: string[]; // Multiple columns → composite key on X-axis (overrides groupColumn)
  pivotColumn?: string;
  ranges?: ChartRange[]; // groupBy "range"
  customGroups?: ChartCustomGroup[]; // groupBy "custom"
  calculated?: { label: string; formula: string }[]; // legado: usar operation "formula"
  rowFilter?: RowFilter[];
  aggregations: ChartAggregation[];
  // "asc" | "desc" es el formato legado: ordena por la primera serie
  sortBy?: { key: string; dir: "asc" | "desc" } | "asc" | "desc";
  limit?: number;
  groupOthers?: boolean; // con limit: suma el resto en "Otros"
  fillGaps?: boolean; // groupBy por fecha: incluye periodos sin datos
};

export type ChartDefinition = {
  id: string;
  type: ChartType;
  title: string;
  dataConfig: ChartDataConfig;
  chartConfig: ChartConfig;
  width?: "half" | "full";
};

export type ChartRange = {
  min: number;
  max: number;
  label: string;
};

export type ChartType = "bar" | "line" | "pie" | "area" | "composed" | "radar";

export type ChatMessageType = {
  idchatme: number;
  chatmeowner: boolean;
  usernick?: string;
  chatmemessagetype: string;
  chatmebody: string;
  chatmestatus: number;
  chatmecreatedat: string;
};

export type ChatType = {
  idchat: number;
  chattype: "direct" | "group" | "channel" | "community_room" | "aura";
  chattitle: string;
  chatdescription: string | null;
  chatavatar: string;
  lastmessageat: string | null;
  lastmessage?: string;
  lastmessageowner?: string;
  participants?: {
    idchatpa: number;
    iduser: number;
    nickname: string;
    role: string;
    profileimage?: string;
    unread?: number;
  }[];
  unread?: number;
};

export type FilterDefinition = {
  id: string;
  label: string;
  type: FilterType;
  placeholder?: string;
  defaultValue?: any;
  required?: boolean;
  cols?: number;
  key?: string;
  operator?: FilterOperator;
  options?: FilterOption[];
  apiEndpoint?: string;
  apiValueKey?: string;
  apiLabelKey?: string;
  isRange?: boolean;
  rangeStart?: string;
  rangeEnd?: string;
  isClearable?: boolean;
  formatOptionLabel?: string;
  // filtros "date": muestra un check "Fecha actual" que fija el valor al token $today
  todayToggle?: boolean;
  // parámetro {{inject}} del SQL en vez de condición WHERE
  inject?: string;
  // "dataset-select": permite elegir varios valores (operador IN)
  multiple?: boolean;
};

export type FilterOperator =
  | "="
  | "!="
  | ">"
  | ">="
  | "<"
  | "<="
  | "LIKE"
  | "IN"
  | "NOT IN";

export type FilterOption = {
  value: string | number;
  label: string;
};

export type FiltersConfig = {
  enabled: boolean;
  filters: FilterDefinition[];
};

export type FilterType =
  | "date"
  | "select"
  | "text"
  | "number"
  | "select-api"
  | "searchable-select"
  | "multi-select"
  | "multi-select-api"
  | "dataset-select"; // lista con los valores que trae el propio reporte

export type FilterValues = {
  [key: string]: any;
};

export type GraphsConfig = {
  enabled: boolean;
  kpis?: KPIConfig[];
  charts: ChartDefinition[];
  calculatedColumns?: CalculatedColumn[];
  columnDescriptions?: Record<string, string>;
};

export type GroupByType =
  | "day"
  | "week"
  | "month"
  | "quarter"
  | "year"
  | "column"
  | "range"
  | "custom";

export type KPIConfig = {
  id: string;
  label: string;
  column: string;
  // "formula": combina otros KPIs por su etiqueta, ej. "[Total] - [Subtotal]"
  operation: AggregationOperation | "formula";
  expression?: string;
  format?: ValueFormat;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  color?: string;
  rowFilter?: RowFilter[];
  hidden?: boolean; // KPI auxiliar para fórmulas, no se muestra
};

export type LineConfig = {
  dataKey: string;
  stroke: string;
  name: string;
  dashed?: boolean;
};

export type RadarConfig = {
  dataKey: string;
  stroke: string;
  fill: string;
  name: string;
};

export type RowFilter = {
  column: string;
  op: RowFilterOperator;
  value: string | string[]; // "between": [desde, hasta]; acepta tokens $today…
};

export type RowFilterOperator =
  | "="
  | "!="
  | "in"
  | "not_in"
  | ">"
  | ">="
  | "<"
  | "<="
  | "between"
  | "contains"
  | "not_contains"
  | "empty"
  | "not_empty";

export type ValueFormat = "number" | "currency" | "percentage" | "integer";

export type LogType = {
  idlog: number;
  logiduser: number;
  logdoctype: string;
  logiddoc: number;
  logeventname: string;
  logstatusprev: number;
  logstatusnext: number;
  logcomments: string | null;
  logcreatedat: string;
};

export type LogUserType = {
  name: string;
  profileimage?: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// OTHERS
// ─────────────────────────────────────────────────────────────────────────────

export type BootstrapColorsType =
  | "primary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "dark"
  | "secondary"
  | "default"
  | "light"
  | "link"
  | "outline-primary"
  | "outline-success"
  | "outline-danger"
  | "outline-warning"
  | "outline-info"
  | "outline-light"
  | "outline-dark"
  | "outline-secondary"
  | "record";

export type PDFTemplateType = {
  idtemplate: number;
  name: string;
  definition: any;
  type: string;
  favorite: number;
  createdat: string;
};

export type PageSizeType =
  | "A3"
  | "A4"
  | "A5"
  | "LETTER"
  | "LEGAL"
  | "TICKET_58"
  | "TICKET_80"
  | [number, number];

export type PageLayoutType = "portrait" | "landscape";

export type DocumentMetaType = {
  name: string;
  version: string;
  page: {
    size: PageSizeType;
    layout?: PageLayoutType;
    margin?:
      | number
      | { top: number; right: number; bottom: number; left: number };
    autoHeight?: boolean;
  };
};

export type ElementTypeType =
  | "image"
  | "text"
  | "line"
  | "circle"
  | "group"
  | "table"
  | "pagenum"
  | "qr"
  | "barcode"
  | "currentdate";

export type BaseElementType = {
  type: ElementTypeType;
  x?: number;
  y?: number;
  visibleIf?: string;
  showOn?: "all" | "first" | "last";
};

export type TextStyleType = {
  fontFamily?: string;
  fontSize?: number;
  color?: string;
};

export type ImageElementType = BaseElementType & {
  type: "image";
  src: string;
  width?: number;
  height?: number;
  fit?: "contain" | "cover" | "scale-down";
};

export type ImageGridElementType = {
  type: "image_grid";
  x?: number;
  y?: number;
  data: string;
  columns?: number;
  cellWidth?: number;
  cellHeight?: number;
  gap?: number;
  visibleIf?: string;
  showOn?: "all" | "first" | "last";
};

export type TextElementType = BaseElementType &
  TextStyleType & {
    type: "text";
    text: string;
    width?: number;
    align?: "left" | "center" | "right" | "justify";
    lineBreak?: boolean;
    /** Una sola línea: lo que no cabe en `width` termina en «…». */
    ellipsis?: boolean;
  };

export type LineElementType = BaseElementType & {
  type: "line";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  lineWidth?: number;
  lineColor?: string;
};

export type CircleElementType = BaseElementType & {
  type: "circle";
  radius: number;
  fillColor?: string;
  strokeColor?: string;
  lineWidth?: number;
};

export type TableElementType = BaseElementType &
  TextStyleType & {
    type: "table";
    width?: number;
    data: string; // dot-notation path into data object, e.g. "order.items"
    paginate?: boolean;
    repeatHeader?: boolean;
    rowsPerPage?: number; // 0 or undefined = let pdfkit handle overflow
    expandConcepts?: boolean; // when true, split "concepts" cell by ", " → one line per concept
    // Colores de la tabla. Todos opcionales y con el gris de siempre por
    // defecto, para que las plantillas guardadas se sigan viendo igual.
    headerBg?: string;
    headerColor?: string;
    stripeBg?: string;
    borderColor?: string;
    // Agrupación por secciones. `sectionBy` es la clave del renglón que las
    // nombra (p. ej. "section" ← orders_det.section_ord); el generador emite
    // una banda cada vez que ese valor cambia, sin reordenar los renglones.
    // Si ningún renglón la trae, la tabla sale plana: no hace falta apagarlo.
    // `sectionTotalKey` es la clave que se suma para el subtotal del grupo, y
    // se imprime en la columna cuyo `key` coincide con ella.
    sectionBy?: string;
    sectionTotalKey?: string;
    sectionBg?: string;
    sectionColor?: string;
    // Texto de la banda. Sin él se imprime el valor agrupado; con él se
    // interpola contra la primera fila del grupo ({{cliente}}, {{dias|number}})
    // más {{section}}, que es el valor agrupado.
    sectionLabel?: string;
    // Junta las filas de cada grupo aunque lleguen intercaladas, en el orden en
    // que aparece cada grupo. Apagado se respeta el orden de los datos, que es
    // lo que necesitan las secciones de un documento.
    sectionRegroup?: boolean;
    // Claves que se suman en la fila de subtotal de cada grupo y en la de total
    // general. Cada suma se imprime en la columna con ese `key`.
    subtotalKeys?: string[];
    sectionFooter?: boolean;
    sectionFooterLabel?: string;
    grandTotal?: boolean;
    grandTotalLabel?: string;
    columns: TableColumnType[];
  };

export type PageNumElementType = BaseElementType &
  TextStyleType & {
    type: "pagenum";
    template?: string; // e.g. "Página {{current}} de {{total}}"
    align?: "left" | "center" | "right";
    width?: number;
  };

export type GroupElementType = BaseElementType & {
  type: "group";
  elements: DocumentElementType[];
};

export type QRElementType = BaseElementType & {
  type: "qr";
  value: string;
  size?: number;
};

// Code 128. Las barras se estiran a width × height; con showText el valor se
// imprime debajo como texto y las barras ocupan el alto restante.
export type BarcodeElementType = BaseElementType & {
  type: "barcode";
  value: string;
  width?: number;
  height?: number;
  showText?: boolean;
  fontSize?: number;
};

export type CurrentDateElementType = BaseElementType & {
  type: "currentdate";
  format?: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  align?: "left" | "center" | "right";
  width?: number;
};

export type DocumentElementType =
  | ImageElementType
  | TextElementType
  | LineElementType
  | CircleElementType
  | GroupElementType
  | TableElementType
  | PageNumElementType
  | QRElementType
  | BarcodeElementType
  | CurrentDateElementType;

export type PDFTemplateDefType = {
  meta: DocumentMetaType;
  defaults?: DocumentDefaultsType;
  elements: DocumentElementType[];
};

export type DocumentDefaultsType = {
  fontFamily?: string;
  fontSize?: number;
  fontStyle?: "normal" | "bold" | "italic" | "bold-italic";
  color?: string;
  lineWidth?: number;
  lineColor?: string;
};

export type TableColumnType = {
  key: string;
  // Texto congelado al añadir la columna. Es lo que se imprime si no hay
  // titleKey (plantillas anteriores a i18n) o si el usuario lo editó a mano.
  title: string;
  // Clave i18n de la cabecera. Si está, el generador de PDF la traduce al
  // idioma de la petición; se borra en cuanto el usuario escribe su propio
  // título, para que su texto siempre gane.
  titleKey?: string;
  width?: number;
  align?: "left" | "center" | "right";
  format?: "number" | "currency" | "date" | string;
  wrap?: boolean;
  headerFontSize?: number;
  fontSize?: number;
  // Un 0 se imprime vacío (columnas de antigüedad: el saldo cae en una sola).
  hideZero?: boolean;
};

type Base = {
  _id: string;
  visibleIf?: string;
  showOn?: "all" | "first" | "last";
};

export type EditorTextType = Base & {
  type: "text";
  x?: number;
  y?: number;
  text: string;
  fontFamily?: string;
  fontSize?: number;
  color?: string;
  align?: "left" | "center" | "right" | "justify";
  width?: number;
  lineBreak?: boolean;
  ellipsis?: boolean;
};

export type EditorImageType = Base & {
  type: "image";
  x?: number;
  y?: number;
  src: string;
  width?: number;
  height?: number;
  fit?: "contain" | "cover" | "scale-down";
};

export type EditorLineType = Base & {
  type: "line";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  lineWidth?: number;
  lineColor?: string;
};

export type EditorCircleType = Base & {
  type: "circle";
  x?: number;
  y?: number;
  radius: number;
  fillColor?: string;
  strokeColor?: string;
  lineWidth?: number;
};

export type EditorTableType = Base & {
  type: "table";
  x?: number;
  y?: number;
  data: string;
  columns: TableColumnType[];
  width?: number;
  fontFamily?: string;
  fontSize?: number;
  paginate?: boolean;
  repeatHeader?: boolean;
  rowsPerPage?: number;
  expandConcepts?: boolean;
  color?: string;
  headerBg?: string;
  headerColor?: string;
  stripeBg?: string;
  borderColor?: string;
  sectionBy?: string;
  sectionTotalKey?: string;
  sectionBg?: string;
  sectionColor?: string;
  sectionLabel?: string;
  sectionRegroup?: boolean;
  subtotalKeys?: string[];
  sectionFooter?: boolean;
  sectionFooterLabel?: string;
  grandTotal?: boolean;
  grandTotalLabel?: string;
};

export type EditorPageNumType = Base & {
  type: "pagenum";
  x?: number;
  y?: number;
  template?: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  align?: "left" | "center" | "right";
  width?: number;
};

export type EditorQRType = Base & {
  type: "qr";
  x?: number;
  y?: number;
  value: string;
  size?: number;
};

export type EditorBarcodeType = Base & {
  type: "barcode";
  x?: number;
  y?: number;
  value: string;
  width?: number;
  height?: number;
  showText?: boolean;
  fontSize?: number;
};

export type EditorCurrentDateType = Base & {
  type: "currentdate";
  x?: number;
  y?: number;
  format?: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  align?: "left" | "center" | "right";
  width?: number;
};

export type EditorElementType =
  | EditorTextType
  | EditorImageType
  | EditorLineType
  | EditorCircleType
  | EditorTableType
  | EditorPageNumType
  | EditorQRType
  | EditorBarcodeType
  | EditorCurrentDateType;

export type BuilderStateType = {
  elements: EditorElementType[];
  selectedId: string | null;
  defaults: DocumentDefaultsType;
};

export type ActionType =
  | { type: "ADD"; element: EditorElementType }
  | { type: "MOVE"; id: string; x: number; y: number }
  | { type: "UPDATE"; id: string; patch: Partial<EditorElementType> }
  | { type: "DELETE"; id: string }
  | { type: "SELECT"; id: string | null }
  | { type: "SET_DEFAULTS"; patch: Partial<DocumentDefaultsType> }
  | {
      type: "RESET";
      elements: EditorElementType[];
      defaults: DocumentDefaultsType;
    };

export type FieldDef = { key: string; label: string };
export type FieldGroup = { group: string; fields: FieldDef[] };

export type NCFormType = "dev" | "bon" | "ant";

export type NormalizedDocType = {
  id: number;
  docnumber: string;
  currency: string;
  docdate: string;
  duedate: string;
  total: number;
  totaldue: number;
  partnerid: number;
  cmpid: number;
  status: number;
};

export type ReturnItemType = {
  iddoc: number;
  docnumber: string;
  iddetail: number;
  idprod: number;
  prodcode: string;
  prodname: string;
  produnitname: string;
  originalQty: number;
  price: number;
  taxes: any[];
  returnQty: string;
};

export type CreditNoteDocType = {
  iddoc: number;
  docnumber: string;
  currency: string;
  docdate: string;
  duedate: string;
  total: number;
  totaldue: number;
  amount: number;
  status: number;
};

export type CreditNoteType = {
  idor: number;
  ncnumber: string;
  nctype: NCFormType;
  idcmp: number;
  cmpname: string;
  idcmer: number;
  cmercode: string;
  cmername: string;
  idwh: number;
  whname: string;
  ncdate: string;
  createdat: string;
  currency: string;
  exchangerate: number;
  payform: string;
  reltype: string;
  financeresolution: string;
  obs: string;
  subtotal: number;
  taxes: number;
  ret: number;
  total: number;
  status: number;
  statusname: string;
  username: string;
  file: string;
  idcfdi: number;
  xmlurl: string;
  stamppending: boolean;
  stamperror: string;
  docs: CreditNoteDocType[];
};

/**
 * "payment" y "credit" son saldos a favor: de un pago de más o de una nota de crédito.
 * "deposit" es un depósito que todavía no tiene cliente.
 */
export type AdvanceKindType = "advance" | "payment" | "credit" | "deposit";

/** Cómo entró un depósito no identificado: con su propio ingreso o desde Tesorería. */
export type AdvanceOriginType = "" | "deposit" | "treasury";

export type AdvanceType = {
  idadv: number;
  folio: string;
  kind: AdvanceKindType;
  origin: AdvanceOriginType;
  /** Folio del pago o de la nota de crédito que generó el saldo a favor. */
  source: string;
  idnc: number;
  idcmp: number;
  cmpname: string;
  idcmer: number;
  cmercode: string;
  cmername: string;
  date: string;
  createdat: string;
  payform: string;
  payformname: string;
  currency: string;
  exchangerate: number;
  subtotal: number;
  taxes: number;
  total: number;
  applied: number;
  available: number;
  cfdiuse: string;
  obs: string;
  stamped: boolean;
  uuid: string;
  xmlurl: string;
  status: number;
  statusname: string;
  username: string;
  opendocs: number;
  opendue: number;
  idpay: number;
  accountname: string;
  paynumber: string;
  reference: string;
  evidence: string;
};

export type AvailableAdvanceType = {
  idadv: number;
  folio: string;
  kind: AdvanceKindType;
  date: string;
  payform: string;
  currency: string;
  total: number;
  available: number;
  stamped: boolean;
};

export type AdvanceDocType = {
  iddoc: number;
  folio: string;
  date: string;
  duedate: string;
  total: number;
  totaldue: number;
  paymethod: string;
  stamped: boolean;
};

export type DepositMatchType = {
  iddoc: number;
  folio: string;
  idcmer: number;
  cmername: string;
  date: string;
  duedate: string;
  totaldue: number;
};

export type AdvanceApplicationType = {
  idoradv: number;
  idadv: number;
  advfolio: string;
  advdate: string;
  idcmer: number;
  cmername: string;
  cmpname: string;
  docs: string;
  kind: "nc" | "payment" | "refund";
  idnc: number;
  idpay: number;
  creditfolio: string;
  createdat: string;
  currency: string;
  amount: number;
  active: boolean;
  statusname: string;
  username: string;
  stamped: boolean;
  pending: boolean;
  stamperror: string;
  canstamprep: boolean;
  xmlurl: string;
};

export type AdvancesSummaryType = {
  available: number;
  balances: number;
  toapply: number;
  applicable: number;
  applicablebalances: number;
  pendingcredits: number;
  deposits: number;
  unidentified: number;
  actionable: number;
};

export type AdvanceCreditsResultType = {
  stamped: number;
  failed: number;
  error: string;
};

export type AdvanceComplementsResultType = {
  stamped: number;
  errors: { folio: string; message: string }[];
};

export type SavedOrderToStampType = { idor: number; folio: string };

export type SavedOrderStampType = SavedOrderToStampType & {
  state:
    | "none"
    | "sending"
    | "uncertain"
    | "stamped"
    | "saved"
    | "rejected"
    | "notsent";
  uuid: string;
  detail: string;
};

// ---------------------------------------------------------------------------
// Columnas disponibles para la tabla de renglones del documento (ordetail)
// ---------------------------------------------------------------------------

export type DetailColumnDef = {
  key: string; // campo real en el objeto de cada renglón — uso interno
  title: string; // título por defecto de la columna en el PDF
  format?: "currency" | "number" | "date";
};

export type DetailColumnGroup = {
  group: string;
  columns: DetailColumnDef[];
};

const OR_DETAIL_COLUMNS: DetailColumnGroup[] = [
  {
    group: "Producto",
    columns: [
      { key: "prodcode", title: "Código" },
      { key: "prodname", title: "Producto / Concepto" },
      { key: "produnitname", title: "Unidad" },
      { key: "section", title: "Sección" },
    ],
  },
  {
    group: "Cantidad y precio",
    columns: [
      { key: "quantity", title: "Cantidad", format: "number" },
      { key: "price", title: "Precio unitario", format: "currency" },
      { key: "discount", title: "Descuento", format: "currency" },
      { key: "subtotal", title: "Subtotal", format: "currency" },
      { key: "total", title: "Total", format: "currency" },
    ],
  },
  {
    group: "Otros",
    columns: [{ key: "obsRow", title: "Observaciones" }],
  },
];

export const DETAIL_COLUMNS_BY_TYPE: Record<string, DetailColumnGroup[]> = {
  cot: OR_DETAIL_COLUMNS,
  ped: OR_DETAIL_COLUMNS,
  fac: OR_DETAIL_COLUMNS,
  note: OR_DETAIL_COLUMNS,
  pos: [],
};

const OR_FIELDS: FieldGroup[] = [
  {
    group: "Documento",
    fields: [
      { key: "doc_codigo", label: "Código del documento" },
      { key: "doc_numero", label: "Número del documento" },
      { key: "doc_fecha_creacion", label: "Fecha de creación" },
      { key: "doc_fecha", label: "Fecha del documento" },
      { key: "doc_vencimiento", label: "Fecha de vencimiento" },
      { key: "doc_estatus", label: "Estatus" },
      { key: "doc_prioridad", label: "Prioridad" },
      { key: "doc_observaciones", label: "Observaciones" },
      { key: "doc_leyenda", label: "Leyenda" },
      { key: "doc_clasificacion", label: "Clasificación" },
      { key: "doc_subclasificacion", label: "Subclasificación" },
    ],
  },
  {
    group: "Cliente",
    fields: [
      { key: "cliente_nombre", label: "Nombre del cliente" },
      { key: "cliente_rfc", label: "RFC del cliente" },
      { key: "cliente_cp", label: "C.P. del cliente" },
      { key: "cliente_codigo", label: "Código del cliente" },
      { key: "cliente_referencia", label: "Referencia del cliente" },
    ],
  },
  {
    group: "Empresa",
    fields: [
      { key: "empresa_nombre", label: "Nombre de la empresa" },
      { key: "empresa_telefono", label: "Teléfono de la empresa" },
      { key: "empresa_rfc", label: "RFC de la empresa" },
      { key: "empresa_cp", label: "C.P. de la empresa" },
      { key: "empresa_referencia", label: "Referencia de la empresa" },
      { key: "empresa_codigo_sat", label: "Código SAT de la empresa" },
      { key: "empresa_logo", label: "Logo de la empresa" },
    ],
  },
  {
    group: "Pago",
    fields: [
      { key: "pago_condiciones", label: "Condiciones de pago" },
      { key: "pago_forma", label: "Forma de pago" },
      { key: "pago_metodo", label: "Método de pago" },
      { key: "pago_uso_cfdi", label: "Uso CFDI" },
      { key: "pago_moneda", label: "Moneda" },
      { key: "pago_tipo_cambio", label: "Tipo de cambio" },
    ],
  },
  {
    group: "Totales",
    fields: [
      { key: "total_subtotal", label: "Subtotal" },
      { key: "total_impuestos", label: "Impuestos" },
      { key: "total_retenciones", label: "Retenciones" },
      { key: "total_descuento", label: "Descuento" },
      { key: "total_total", label: "Total" },
      { key: "total_pendiente", label: "Total pendiente" },
    ],
  },
  {
    group: "CFDI",
    fields: [
      { key: "cfdi_uuid", label: "UUID del CFDI" },
      { key: "cfdi_fecha", label: "Fecha del CFDI" },
      { key: "cfdi_qr", label: "Código QR del CFDI" },
      { key: "cfdi_cadena", label: "Cadena del CFDI" },
      { key: "cfdi_sello_cfd", label: "Sello CFD" },
      { key: "cfdi_sello_sat", label: "Sello SAT" },
    ],
  },
  {
    group: "Almacén / Usuario",
    fields: [
      { key: "almacen_nombre", label: "Nombre del almacén" },
      { key: "usuario_nombre", label: "Nombre del usuario" },
      { key: "usuario_telefono", label: "Teléfono del usuario" },
      { key: "usuario_correo", label: "Correo del usuario" },
    ],
  },
];

export const FIELDS_BY_TYPE: Record<string, FieldGroup[]> = {
  cot: OR_FIELDS,
  ped: OR_FIELDS,
  fac: OR_FIELDS,
  note: OR_FIELDS,
  pos: [],
};

export const TYPE_LABELS: Record<string, string> = {
  cot: "Cotización",
  ped: "Pedido",
  fac: "Factura",
  note: "Nota",
  pos: "Ticket de venta",
};

/**
 * Mapeo de clave amigable → campo real del resultado de la query (ordersResult).
 * El generador de PDF usa este mapa para resolver {{variable}} en la plantilla.
 */
export const OR_FIELD_MAP: Record<string, string> = {
  doc_codigo: "doccode_or",
  doc_numero: "docnumber_or",
  doc_fecha_creacion: "createdat_or",
  doc_fecha: "docdate_or",
  doc_vencimiento: "duedate_or",
  doc_estatus: "name_status",
  doc_prioridad: "priority_or",
  doc_observaciones: "newobs_or",
  doc_leyenda: "leyend_or",
  doc_clasificacion: "clas_or",
  doc_subclasificacion: "subclas_or",

  cliente_nombre: "name_party",
  cliente_rfc: "rfc_party",
  cliente_cp: "cp_party",
  cliente_codigo: "code_party",
  cliente_referencia: "rf_party",

  empresa_nombre: "name_cmp",
  empresa_telefono: "tel_cmp",
  empresa_rfc: "rfc_cmp",
  empresa_cp: "cp_cmp",
  empresa_referencia: "rf_cmp",
  empresa_codigo_sat: "satcode_cmp",
  empresa_logo: "logourl_cmp",

  pago_condiciones: "payterms_or",
  pago_forma: "payform_or",
  pago_metodo: "paymethod_or",
  pago_uso_cfdi: "cfdiuse_or",
  pago_moneda: "currency_or",
  pago_tipo_cambio: "exchangerate_or",

  total_subtotal: "subtotal_or",
  total_impuestos: "taxes_or",
  total_retenciones: "ret_or",
  total_descuento: "discount_or",
  total_total: "total_or",
  total_pendiente: "totaldue_or",

  cfdi_uuid: "uuid_cfdi",
  cfdi_fecha: "cfdidate_cfdi",
  cfdi_qr: "qr_cfdi",
  cfdi_cadena: "string_cfdi",
  cfdi_sello_cfd: "sellocfd_cfdi",
  cfdi_sello_sat: "sellosat_cfdi",

  almacen_nombre: "name_wh",
  usuario_nombre: "name_user",
  usuario_telefono: "tel_user",
  usuario_correo: "mail_user",
};

export type BarcodeType = {
  idbarcode: number;
  barcodetype: string;
  barcodeidtarget: number;
  barcodebarcode: string;
  barcodestatus: number;
  barcodeiduser: number;
  barcodecreatedat: string;
};

/** Tablero del optimizador de cortes de la caja de herramientas. Medidas en mm; count null = sin límite. */
export type PanelCutStockType = {
  length: number;
  width: number;
  count: number | null;
};

export type PanelCutPieceType = {
  length: number;
  width: number;
  quantity: number;
  /** Con veta: la pieza no se gira. */
  grain: boolean;
};

export type PanelCutRequestType = {
  stocks: PanelCutStockType[];
  pieces: PanelCutPieceType[];
  settings: VetaCutSettingsType;
};

export type PanelCutStockPlanType = {
  /** Posición del tablero en la lista enviada; placement.piece es la posición de la pieza. */
  stock: number;
  length: number;
  width: number;
  boards: number;
  usage: number;
  cuts?: number;
  sheets: VetaCutSheetType[];
};

export type PanelCutResultType = {
  settings: VetaCutSettingsType;
  stocks: PanelCutStockPlanType[];
  /** Piezas que no cupieron en ningún tablero con existencia. */
  unplaced: { piece: number; quantity: number }[];
};

/** Por qué se detuvo una recurrencia: agrupa las causas por lo que hay que corregir. */
export type RecurrenceErrorCode =
  | "customer"
  | "billing"
  | "company"
  | "stamping"
  | "stock"
  | "product"
  | "template"
  | "unknown";

export type RecurrenceType = {
  idrec: number;
  doctype: string;
  iddoc: number;
  frequency: string;
  startdate: string;
  enddate: string | null;
  nextrundate: string | null;
  lastrundate: string | null;
  createdat: string;
  status: number;
  iduser: number;
  username?: string;
  targettype?: number;
  stamp?: number;
  errorcode?: RecurrenceErrorCode | "";
  errordetail?: string;
  errordate?: string | null;
  missedruns?: number;
  oldruns?: number;
};

export type OrderRecurrenceType = RecurrenceType & {
  idor: number;
  ordocnumber2: string;
  idcmer: number;
  cmername: string;
  cmercode: string;
  idcmp: number;
  cmpname: string;
  idwh: number;
  whname: string;
  orcurrency: string;
  orexchangerate: string;
  ortotal: string;
  targettype?: number;
};

export type BillingSerieType = {
  idbillserie: number;
  code: string;
  type: string;
  idcmp?: number;
  cmpname?: string;
  usedateprefix: number;
  startingfolio: string;
  iduser: number;
  createdat: string;
};

export type AssortStockRow = {
  idord: number;
  idprod: number;
  prodcode: string;
  prodname: string;
  prodbatch: number;
  tracked: boolean;
  quantity: number;
  quantityassorted: number;
  pending: number;
  available: number;
  batches: { idbatch: number; available: number }[];
};

export type ReviewRow = {
  row: AssortStockRow;
  typed: number;
  available: number | null;
};

// ApesSign: solicitudes de firma sobre PDFs del archivero.
// Coordenadas de campos normalizadas 0..1, origen arriba-izquierda, respecto a la
// página tal como la muestra pdf.js (viewport con la rotación /Rotate ya aplicada).

export type SignRequestStateType =
  | "pending"
  | "completed"
  | "declined"
  | "expired"
  | "canceled";

export type SignRecipientStateType = "pending" | "viewed" | "signed" | "declined";

export type SignFieldKindType =
  | "signature"
  | "initials"
  | "name"
  | "date"
  | "text"
  | "checkbox";

export type SignEventKindType =
  | "created"
  | "sent"
  | "resent"
  | "viewed"
  | "signed"
  | "declined"
  | "completed"
  | "sealed"
  | "downloaded"
  | "canceled"
  | "expired";

export type SignPageType = { w: number; h: number; rotate: number };

export type SignFieldBoxType = {
  page: number; // 1-based
  x: number;
  y: number;
  w: number;
  h: number;
};

export type SignCreateRecipientType = {
  key: string; // id temporal del cliente para ligar campos
  name: string;
  email?: string;
  phone?: string;
  idparty?: number;
  iduserint?: number;
  sendEmail?: boolean;
};

export type SignCreateFieldType = SignFieldBoxType & {
  recipientKey: string;
  type: SignFieldKindType;
  required: boolean;
};

export type SignCreatePayloadType = {
  idrecord: number;
  title: string;
  message?: string;
  expiresDays?: number; // 1..365, default 30
  recipients: SignCreateRecipientType[];
  fields: SignCreateFieldType[];
};

export type SignCreatedRecipientType = {
  idrsgr: number;
  key: string;
  name: string;
  email: string;
  phone: string;
  link: string;
  emailed: boolean;
};

export type SignCreateResultType = {
  idsgr: number;
  recipients: SignCreatedRecipientType[];
  warnings: ("existingSignatures" | "noMailAccount" | "mailFailed")[];
};

export type SignRequestRowType = {
  idsgr: number;
  uuid: string;
  title: string;
  state: SignRequestStateType;
  idrecord: number;
  idrecordfinal: number;
  recordname: string;
  requester: string;
  signed: number;
  total: number;
  createdat: string;
  completedat: string | null;
  expires: string | null;
  error: string; // último error del sellado; vacío si no hubo
};

export type SignRecipientDetailType = {
  idrsgr: number;
  name: string;
  email: string;
  phone: string;
  state: SignRecipientStateType;
  viewedat: string | null;
  signedat: string | null;
  declinereason: string;
  link: string; // vacío si ya firmó/rechazó o la solicitud no está pendiente
  mine: boolean; // el firmante es el usuario que consulta
};

export type SignEventRowType = {
  idesgr: number;
  type: SignEventKindType;
  recipient: string;
  ip: string;
  createdat: string;
  data: Record<string, unknown>;
};

export type SignRequestDetailType = {
  request: SignRequestRowType & {
    message: string;
    originalhash: string;
    finalhash: string;
    pages: SignPageType[];
  };
  recipients: SignRecipientDetailType[];
  events: SignEventRowType[];
};

export type SignRecordStatusType = {
  idsgr: number;
  state: SignRequestStateType | "final";
  signed: number;
  total: number;
};

export type SignRecordsStatusMapType = Record<number, SignRecordStatusType>;

export type SignPublicFieldType = SignFieldBoxType & {
  idfsgr: number;
  type: SignFieldKindType;
  required: boolean;
  value: string;
};

export type SignPublicViewType = {
  company: { name: string };
  request: {
    title: string;
    message: string;
    state: SignRequestStateType;
    uuid: string;
    originalhash: string;
    finalhash: string;
    pages: SignPageType[];
    requester: string;
    createdat: string;
    expires: string | null;
  };
  recipient: {
    name: string;
    email: string;
    state: SignRecipientStateType;
    signedat: string | null;
  };
  fields: SignPublicFieldType[];
  others: { name: string; state: SignRecipientStateType }[];
  canSign: boolean;
  canDownloadFinal: boolean;
};

export type SignCaptureType = {
  type: "draw" | "type" | "upload";
  image: string; // data URL PNG
};

export type SignSubmitPayloadType = {
  token: string;
  values: { idfsgr: number; value: string }[]; // solo text/checkbox ("true"/"false")
  signature: SignCaptureType; // para campos signature
  initials?: SignCaptureType; // para campos initials; si falta se usa signature
  consent: true;
};

export type SignSubmitResultType = {
  ok: true;
  recipientState: SignRecipientStateType;
  requestState: SignRequestStateType;
};

// ─────────────────────────────────────────────────────────────────────────────
// CRM
// ─────────────────────────────────────────────────────────────────────────────

export type CrmActivityOutcomeType = { code: string; name: string };

/** Catálogo crm_activity_types (llamada, WhatsApp, reunión, visita, tarea...). */
export type CrmActivityTypeType = {
  idcrmat: number;
  code: string;
  name: string;
  icon: string;
  color: string;
  defaultminutes: number;
  countsascontact: boolean;
  outcomes: CrmActivityOutcomeType[];
  order: number;
  status: number;
};

export type CrmActivityTabType =
  | "overdue"
  | "today"
  | "upcoming"
  | "done"
  | "pending"
  | "all";

/**
 * Actividad = workitem del Espacio de trabajo (idwi es la llave). Si tiene
 * fecha, idcal es su entrada de calendario. start/end en hora local; start
 * vacío = tarea sin fecha.
 */
export type CrmActivityType = {
  idwi: number;
  idcal: number;
  code: string;
  wistatus: number;
  title: string;
  description: string;
  notes: string;
  start: string;
  end: string;
  allday: boolean;
  type: string;
  typename: string;
  typecolor: string;
  typeicon: string;
  idagent: number;
  agentname: string;
  idparty: number;
  partyname: string;
  partytel: string;
  partyemail: string;
  status: number;
  priority: number;
  reminder: number;
  outcome: string;
  doneat: string | null;
  idopp: number;
  iduser: number;
  /** Pipeline de la actividad (0 = ninguno). */
  idpipe: number;
  /** Etapa a la que pasa el cliente cuando se complete (0 = ninguna). */
  idpipestep: number;
  pipeline: string;
  step: string;
  stepcolor: string;
  waidcc: number;
  waidca: number;
};

/** Renglón de la bitácora del cliente (GET /crm/get-party-log/:idparty). */
export type CrmPartyLogType = {
  idpact: number;
  type: string;
  typename: string;
  typecolor: string;
  typeicon: string;
  direction: "in" | "out" | "";
  subject: string;
  body: string;
  outcome: string;
  /** Momento en que ocurrió (ISO). */
  occurredat: string;
  source: string;
  countsascontact: boolean;
  iduser: number;
  username: string;
  idpipe: number;
  pipeline: string;
  idpipestep: number;
  step: string;
  stepcolor: string;
};

export type CrmPartyLogPageType = {
  items: CrmPartyLogType[];
  hasmore: boolean;
};

export type CrmTimelineKindType =
  | "contact"
  | "whatsapp"
  | "email"
  | "form"
  | "stage"
  | "quotation"
  | "order"
  | "sale"
  | "creditnote"
  | "payment"
  | "agent";

export type CrmTimelineItemType = {
  key: string;
  kind: CrmTimelineKindType;
  /** Instante ISO en UTC; también ordena la línea de tiempo. */
  at: string;
  /** Fecha en la zona del sistema, para lo que no tiene hora. */
  localdate: string;
  dateonly: boolean;
  type?: string;
  typename?: string;
  typecolor?: string | null;
  typeicon?: string | null;
  direction?: "in" | "out" | "";
  subject?: string;
  body?: string;
  outcome?: string;
  source?: string;
  username?: string | null;
  idpipe?: number;
  pipeline?: string | null;
  step?: string | null;
  stepcolor?: string | null;
  action?: "created" | "forward" | "backward" | null;
  idmail?: number;
  mailref?: string;
  canopen?: boolean;
  idpfs?: number | null;
  verified?: number | null;
  match?: CrmFormMatchType | null;
  applied?: boolean;
  idcc?: number;
  idca?: number;
  account?: string;
  inbound?: number;
  outbound?: number;
  idor?: number;
  ortype?: number;
  ortype2?: number;
  hascfdi?: boolean;
  idpay?: number;
  docnumber?: string;
  status?: number;
  statusname?: string | null;
  amount?: number;
  due?: number;
  currency?: string;
  payform?: string;
  docs?: string;
  agent?: string | null;
  prevagent?: string | null;
};

export type CrmTimelinePageType = {
  items: CrmTimelineItemType[];
  hasmore: boolean;
  cursor: string | null;
  /** Solo en la primera página. */
  counts: Partial<Record<CrmTimelineKindType, number>> | null;
};

export type CrmFormMatchType = "new" | "phone" | "email" | "ambiguous";

export type CrmFormSubmissionType = {
  idpfs: number;
  formname: string;
  idparty: number;
  name: string;
  phone: string;
  email: string;
  match: CrmFormMatchType;
  verified: boolean;
  applied: boolean;
  createdat: string;
  fields: { name: string; type: string; value: string }[];
  canapply: boolean;
};

export type CrmActivityCountsType = {
  overdue: number;
  today: number;
  upcoming: number;
  donetoday: number;
  total: number;
};

/** Datos que se mandan al crear o editar una actividad. */
export type CrmActivityInputType = {
  type: string;
  title?: string;
  idparty?: number;
  idopp?: number;
  /** "YYYY-MM-DD" (todo el día), "YYYY-MM-DD HH:mm" o null (tarea sin fecha). */
  start: string | null;
  end?: string;
  allday?: boolean;
  minutes?: number;
  idagent?: number;
  priority?: number;
  reminder?: number;
  notes?: string;
  /** Etapa a la que pasa el cliente cuando se complete (0 = ninguna). */
  idpipe?: number;
  idpipestep?: number;
};

/** Encabezado de la ficha del cliente (GET /crm/get-party-summary/:idparty). */
export type CrmPartySummaryType = {
  idparty: number;
  name: string;
  type: number;
  tel: string;
  email: string;
  idagent: number;
  agentname: string;
  lastcontact: string | null;
  lastcontacttype: string;
  lastpurchase: string | null;
  balances: { currency: string; due: number; overdue: number }[];
  pending: number;
  overdueactivities: number;
  next: {
    idwi: number;
    title: string;
    type: string;
    allday: boolean;
    start: string;
  } | null;
  waidcc: number;
  waidca: number;
  score: number;
  followers: CrmFollowerType[];
  today: string;
};

export type CrmFollowerType = { iduser: number; name: string };

export type CrmDuplicatePartyType = {
  idparty: number;
  code: string;
  name: string;
  rfc: string;
  tel: string;
  email: string;
  agent: string;
  orders: number;
};

export type CrmDuplicateKindType = "phone" | "email" | "rfc";

export type CrmDuplicateGroupType = {
  kind: CrmDuplicateKindType;
  value: string;
  parties: CrmDuplicatePartyType[];
};

export type CrmMergeBlockerType = { code: string; idparty: number };

export type CrmMergePartyType = Record<string, string | number | null> & {
  idparty: number;
  agentname: string | null;
};

export type CrmMergePreviewType = {
  keep: number;
  merged: number[];
  fields: string[];
  parties: CrmMergePartyType[];
  counts: Record<string, number>;
  blockers: CrmMergeBlockerType[];
};

export type CrmDnsRecordType = {
  type: string;
  name: string;
  value: string;
  required: boolean;
};

export type CrmCampaignDomainType = {
  configured: boolean;
  domain: string;
  verified: boolean;
  suspended: boolean;
  dailylimit: number;
  senttoday: number;
  records: CrmDnsRecordType[];
  maxrecipients: number;
  fromname: string;
  fromlocal: string;
  replyto: string;
};

export type CrmCampaignPreviewType = {
  selected: number;
  accessible: number;
  valid: number;
  noemail: number;
  suppressed: number;
  duplicated: number;
  maxrecipients: number;
};

export type CrmCampaignStatusType =
  | "queued"
  | "sending"
  | "paused"
  | "done"
  | "cancelled";

export type CrmCampaignIssueType = {
  email: string;
  name: string;
  status: string;
  error: string;
};

export type CrmCampaignType = {
  idcamp: number;
  name: string;
  subject: string;
  status: CrmCampaignStatusType;
  pausereason: string;
  username: string;
  createdat: string;
  startedat: string | null;
  finishedat: string | null;
  total: number;
  pending: number;
  sent: number;
  failed: number;
  skipped: number;
  bounced: number;
  complained: number;
  issues?: CrmCampaignIssueType[];
};

export type CrmScoreWeightsType = {
  recency: number;
  inbound: number;
  forms: number;
  purchases: number;
  overdue: number;
};

export type CrmSettingsType = {
  digesthour: number;
  scoreweights: CrmScoreWeightsType;
  campaignmaxrecipients: number;
  activitytypes: CrmActivityTypeType[];
};

export type CrmBulkRecipientType = {
  idparty: number;
  partyname: string;
  partytel: string;
  partyemail: string;
  partyidcc: number;
  partyidca: number;
  partylastinboundat: string | null;
};
export type BusinessReviewPeriodType = "month" | "quarter" | "year";

export type BusinessReviewPointType = {
  key: string;
  amount: number;
  count: number;
};

export type BusinessReviewRankType = {
  id: number;
  name: string;
  amount: number;
  share: number;
  count?: number;
  quantity?: number;
  unit?: string;
};

export type BusinessReviewCompareType = {
  start: string;
  end: string;
  amount: number;
  count: number;
  avgTicket: number;
  amountPct: number | null;
  countPct: number | null;
  avgTicketPct: number | null;
};

export type BusinessReviewSalesType = {
  total: number;
  gross: number;
  credits: number;
  count: number;
  avgTicket: number;
  monthlyAvg: number;
  dailyAvg: number;
  activeDays: number;
  activeMonths: number;
  seriesUnit: "day" | "month";
  series: BusinessReviewPointType[];
  quarters: BusinessReviewPointType[];
  previous: BusinessReviewCompareType | null;
  lastYear: BusinessReviewCompareType | null;
};

export type BusinessReviewMixType = {
  lineTotal: number;
  productsSold: number;
  products80: number;
  top10Share: number;
  topProducts: BusinessReviewRankType[];
  groups: BusinessReviewRankType[];
  families: BusinessReviewRankType[];
};

export type BusinessReviewCustomersType = {
  identifiedTotal: number;
  identifiedShare: number;
  customersCount: number;
  newCustomers: number;
  customers80: number;
  top2Share: number;
  top5Share: number;
  top: BusinessReviewRankType[];
  classes: BusinessReviewRankType[];
};

export type BusinessReviewReceivablesType = {
  asOf: string;
  total: number;
  overdue: number;
  overdueShare: number;
  docs: number;
  buckets: { key: "current" | "d1_30" | "d31_60" | "d61_90" | "d90"; amount: number }[];
  topDebtors: BusinessReviewRankType[];
};

export type BusinessReviewCollectionsType = {
  total: number;
  count: number;
  cashShare: number;
  monthlyAvg: number;
  dailyAvg: number;
  series: BusinessReviewPointType[];
  payforms: BusinessReviewRankType[];
};

export type BusinessReviewInputQuarterType = {
  key: string;
  quantity: number;
  avgCost: number;
  minPrice: number;
  maxPrice: number;
};

export type BusinessReviewMainInputType = {
  id: number;
  name: string;
  unit: string;
  quantity: number;
  amount: number;
  share: number;
  avgCost: number;
  minPrice: number;
  maxPrice: number;
  quarters: BusinessReviewInputQuarterType[];
};

export type BusinessReviewPurchasesType = {
  total: number;
  count: number;
  avg: number;
  topSupplierShare: number;
  monthsWithout: string[];
  series: BusinessReviewPointType[];
  suppliers: BusinessReviewRankType[];
  mainInput: BusinessReviewMainInputType | null;
};

export type BusinessReviewExpensesType = {
  total: number;
  count: number;
  categoryMode: "class" | "supplier" | null;
  series: BusinessReviewPointType[];
  categories: BusinessReviewRankType[];
};

export type BusinessReviewTeamType = {
  mode: "agent" | "user";
  people: BusinessReviewRankType[];
};

export type BusinessReviewHabitsType = {
  bestDay: { date: string; amount: number; count: number } | null;
  bestWeekday: { weekday: number; amount: number; share: number } | null;
  weekdays: { weekday: number; amount: number; count: number }[];
  peakHour: { hour: number; count: number; share: number } | null;
  hours: { hour: number; count: number }[];
  biggestSale: { folio: string; date: string; amount: number; customer: string } | null;
  bestMonth: BusinessReviewPointType | null;
  worstMonth: BusinessReviewPointType | null;
};

export type BusinessReviewApesType = {
  cfdis: number;
  documents: number;
  activeUsers: number;
  aiTokens: number;
  workflowRuns: number;
  newCustomers: number;
  newProducts: number;
};

export type BusinessReviewOutlookType = {
  start: string;
  end: string;
  amount: number;
  changePct: number | null;
  method: "seasonal" | "trend" | "forecast";
  low?: number;
  high?: number;
  errorPct?: number | null;
  basisAmount: number;
  growthPct: number | null;
  months: number;
};

export type BusinessReviewDataType = {
  version: number;
  period: BusinessReviewPeriodType;
  start: string;
  end: string;
  effectiveStart: string;
  company: { idcmp: number; name: string; logo: string };
  sales: BusinessReviewSalesType;
  mix: BusinessReviewMixType | null;
  customers: BusinessReviewCustomersType | null;
  receivables: BusinessReviewReceivablesType | null;
  collections: BusinessReviewCollectionsType | null;
  purchases: BusinessReviewPurchasesType | null;
  expenses: BusinessReviewExpensesType | null;
  team: BusinessReviewTeamType | null;
  habits: BusinessReviewHabitsType | null;
  apes: BusinessReviewApesType | null;
  outlook?: BusinessReviewOutlookType | null;
};

export type BusinessReviewInsightType = {
  key: string;
  slide: string;
  severity: "positive" | "neutral" | "warning";
  values: Record<string, number | string>;
};

export type BusinessReviewTextsType = Record<string, string>;

export type BusinessReviewItemType = {
  idbrv: number;
  idcmp: number;
  cmpname: string;
  period: BusinessReviewPeriodType;
  startdate: string;
  enddate: string;
  status: number;
  error: string;
  total: number;
  updatedat: string;
};

export type BusinessReviewType = BusinessReviewItemType & {
  data: BusinessReviewDataType | null;
  texts: BusinessReviewTextsType;
  insights: BusinessReviewInsightType[];
  model: string;
};

export type BusinessReviewAccessType = {
  allowed: boolean;
  consolidated: boolean;
};

export type BusinessReviewSummaryType = {
  idbrv: number;
  source: "stored" | "live";
  idcmp: number;
  cmpname: string;
  period: BusinessReviewPeriodType;
  startdate: string;
  enddate: string;
  closed: boolean;
  data: BusinessReviewDataType | null;
  texts: BusinessReviewTextsType;
  insights: BusinessReviewInsightType[];
  highlights?: string[];
};

export type TreasuryScenarioType = "conservative" | "base" | "optimistic";

export type TreasuryAgingKeyType = "current" | "d1_30" | "d31_60" | "d61_90" | "d90";

export type TreasuryFlowSourceType =
  | "receivables"
  | "recurringSales"
  | "newSales"
  | "scheduledIn"
  | "otherIn"
  | "payables"
  | "recurringExpenses"
  | "newExpenses"
  | "expenseRequests"
  | "scheduledOut"
  | "otherOut";

export type TreasuryFxSourceType = "query" | "payments" | "orders" | "purchaseorders" | "none";

export type TreasuryFxType = {
  currency: string;
  rate: number | null;
  inferred: number | null;
  source: TreasuryFxSourceType;
  date: string | null;
};

export type TreasuryCompanyType = {
  idcmp: number;
  name: string;
  accounting: boolean;
};

export type TreasuryAccountType = {
  idaccount: number;
  idcmp: number;
  cmpname: string;
  name: string;
  bank: string;
  type: string;
  currency: string;
  classification: string;
  color: string;
  balance: number;
  balanceBase: number | null;
  futureAmount: number;
  mixedCurrency: number;
};

export type TreasuryGroupType = { key: string; amount: number; count: number };

export type TreasuryCurrencyGroupType = {
  currency: string;
  amount: number;
  amountBase: number | null;
  count: number;
};

export type TreasuryDocType = {
  id: number;
  folio: string;
  idparty: number;
  party: string;
  date: string;
  amount: number;
  overdue: number;
};

export type TreasuryAgingType = {
  total: number;
  overdue: number;
  overdueShare: number;
  docs: number;
  parties: number;
  dueNext7: number;
  dueNext30: number;
  avgDaysOverdue: number;
  buckets: { key: TreasuryAgingKeyType; amount: number }[];
  top: BusinessReviewRankType[];
  upcoming: TreasuryDocType[];
};

export type TreasuryReceivablesType = TreasuryAgingType & { avgDelayDays: number };

export type TreasuryBalanceSheetType = {
  asOf: string;
  totalAsset: number;
  totalLiability: number;
  totalEquity: number;
  netResult: number;
  fixedAssets: number;
  longTermLiabilities: number;
  balanced: boolean;
  unmappedShare: number;
  companies: number;
};

export type TreasuryRunwayType = {
  avgInflow: number;
  avgOutflow: number;
  burn: number;
  months: number | null;
  daysCash: number | null;
};

export type TreasuryPositionType = {
  cash: {
    total: number;
    byType: TreasuryGroupType[];
    byCurrency: TreasuryCurrencyGroupType[];
    byClassification: TreasuryGroupType[];
    accounts: TreasuryAccountType[];
  };
  posCash: { amount: number; sessions: number } | null;
  liquidity: number;
  receivables: TreasuryReceivablesType | null;
  payables: TreasuryAgingType | null;
  expenseRequests: { count: number; amount: number } | null;
  inventory: { amount: number; products: number } | null;
  workingCapital: { amount: number; quick: number };
  balanceSheet: TreasuryBalanceSheetType | null;
  runway: TreasuryRunwayType;
};

export type TreasuryHistoryPointType = {
  key: string;
  partial: boolean;
  inflow: number;
  outflow: number;
  net: number;
  transfers: number;
  balance: number;
  collections: number;
  suppliers: number;
  expenses: number;
  otherIn: number;
  otherOut: number;
};

export type TreasuryForecastBucketType = {
  key: string;
  start: string;
  end: string;
  inflowCommitted: number;
  inflowEstimated: number;
  outflowCommitted: number;
  outflowEstimated: number;
  flows: Partial<Record<TreasuryFlowSourceType, number>>;
  net: number;
  opening: number;
  closing: number;
};

export type TreasuryForecastScenarioDataType = {
  weeks: TreasuryForecastBucketType[];
  months: TreasuryForecastBucketType[];
  quarters: TreasuryForecastBucketType[];
  minBalance: { date: string; amount: number };
  firstNegative: { date: string; amount: number } | null;
};

export type TreasuryForecastAssumptionsType = {
  avgDelayDays: number;
  collectedSameWeek: number;
  collected60: number;
  paidSameWeek: number;
  salesLevel: number;
  salesGrowth: number;
  expensesLevel: number;
  expensesGrowth: number;
  salesBand: number;
  expensesBand: number;
  seasonality: number[];
  historyMonths: number;
  recurrences: number;
};

export type TreasuryForecastType = {
  startBalance: number;
  horizonEnd: string;
  scenarios: Record<TreasuryScenarioType, TreasuryForecastScenarioDataType>;
  assumptions: TreasuryForecastAssumptionsType;
};

export type TreasuryWarningCodeType =
  | "fxMissing"
  | "mixedCurrency"
  | "futureMovements"
  | "unassignedAccounts"
  | "shortHistory"
  | "accountingUnbalanced"
  | "negativeStock"
  | "uncostedInventory"
  | "baseCurrency";

export type TreasuryWarningType = { code: TreasuryWarningCodeType; value?: number | string };

export type TreasuryDashboardType = {
  version: number;
  asOf: string;
  baseCurrency: "MXN";
  idcmps: number[];
  companies: TreasuryCompanyType[];
  fx: TreasuryFxType[];
  position: TreasuryPositionType;
  history: TreasuryHistoryPointType[];
  forecast: TreasuryForecastType;
  warnings: TreasuryWarningType[];
};

export type GoalMetricType =
  | "sales_amount"
  | "sales_count"
  | "avg_ticket"
  | "collected"
  | "returns_amount"
  | "discount_amount"
  | "units"
  | "new_customers"
  | "active_customers"
  | "activities"
  | "quotes_count"
  | "quotes_amount"
  | "route_visits"
  | "gross_profit"
  | "margin_pct"
  | "manual"
  | "scorecard";

export type GoalMetricFamilyType = "sales" | "products" | "activity" | "profit" | "manual" | "composite";
export type GoalMetricKindType = "amount" | "count" | "quantity" | "percent";
export type GoalSubjectKindType = "agent" | "team" | "company" | "warehouse" | "customer";
export type GoalAttributionType = "participation" | "agent_field" | "captured_by" | "customer_owner";
export type GoalPeriodType = "week" | "month" | "quarter" | "year" | "custom";
export type GoalVisibilityType = "self" | "ranking" | "all";
export type GoalDirectionType = "min" | "max";
export type GoalBaseType = "subtotal" | "total";
export type GoalSplitType = "full" | "equal";
export type GoalFilterModeType = "include" | "exclude";
export type GoalStateType = "achieved" | "ontrack" | "atrisk" | "behind" | "exceeded";
export type GoalPayeeType = "subject" | "members_each" | "members_split";
export type GoalTierKindType = "fixed" | "pct_actual" | "pct_excess" | "per_unit" | "commission";
export type GoalBonusStatusType = "preview" | "pending" | "applied" | "cancelled" | "mixed";

export type GoalFilterFieldType =
  | "product"
  | "family"
  | "group"
  | "subgroup"
  | "prodclas"
  | "customer"
  | "custclas"
  | "zone"
  | "company"
  | "warehouse"
  | "doctype"
  | "channel"
  | "activity"
  | "outcome";

export type GoalFilterType = {
  field: GoalFilterFieldType;
  mode: GoalFilterModeType;
  value: string;
  label?: string;
};

export type GoalSubjectType = {
  idsubject: number;
  name: string;
  code?: string;
  target: number;
};

export type GoalTargetType = {
  idsubject: number;
  periodstart: string;
  target: number;
};

export type GoalTierType = {
  frompct: number;
  kind: GoalTierKindType;
  value: number;
};

export type GoalGateType = {
  idref: number;
  minpct: number;
  name?: string;
};

export type GoalComponentType = {
  idref: number;
  weight: number;
  cappct: number;
  name?: string;
};

export type GoalType = {
  idgoal: number;
  name: string;
  desc: string;
  metric: GoalMetricType;
  base: GoalBaseType;
  netcredits: boolean;
  direction: GoalDirectionType;
  subject: GoalSubjectKindType;
  attribution: GoalAttributionType;
  split: GoalSplitType;
  period: GoalPeriodType;
  startdate: string;
  enddate: string | null;
  unit: string;
  warnpct: number;
  gracedays: number;
  visibility: GoalVisibilityType;
  notify: boolean;
  status: number;
  createdby?: number;
  createdat?: string;
  idcom: number;
  idcmp: number;
  payee: GoalPayeeType;
  bonusfrom: string | null;
  filters: GoalFilterType[];
  subjects: GoalSubjectType[];
  targets: GoalTargetType[];
  tiers: GoalTierType[];
  gates: GoalGateType[];
  components: GoalComponentType[];
};

export type GoalMetricDefType = {
  key: GoalMetricType;
  family: GoalMetricFamilyType;
  kind: GoalMetricKindType;
  aggregate: "sum" | "ratio" | "distinct";
  subjects: GoalSubjectKindType[];
  attributions: GoalAttributionType[];
  filters: GoalFilterFieldType[];
  usesBase: boolean;
  usesCredits: boolean;
  direction: GoalDirectionType;
  approximate?: boolean;
  allowsEntries: boolean;
  tierKinds: GoalTierKindType[];
};

export type GoalCatalogOptionType = { value: string; label: string };

export type GoalRefOptionType = {
  idgoal: number;
  name: string;
  metric: GoalMetricType;
  subject: GoalSubjectKindType;
  period: GoalPeriodType;
};

export type GoalCatalogType = {
  metrics: GoalMetricDefType[];
  activities: GoalCatalogOptionType[];
  outcomes: GoalCatalogOptionType[];
  commissions: GoalCatalogOptionType[];
  goals: GoalRefOptionType[];
  unlinkedUsers: string[];
  permissions: { view: boolean; manage: boolean; capture: boolean };
};

export type GoalPeriodInfoType = {
  key: string;
  start: string;
  end: string;
  totalDays: number;
  elapsedDays: number;
  remainingDays: number;
  closed: boolean;
  current: boolean;
};

export type GoalProgressType = {
  idsubject: number;
  name: string;
  code: string;
  target: number;
  actual: number;
  pct: number;
  projection: number;
  projectionPct: number;
  remaining: number;
  dailyNeeded: number;
  state: GoalStateType;
  rank: number;
  isMe?: boolean;
  bonus?: GoalBonusInfoType;
};

export type GoalBonusPayeeType = {
  idagent: number;
  name: string;
  amount: number;
  status: GoalBonusStatusType;
};

export type GoalBonusInfoType = {
  amount: number;
  tier: GoalTierType | null;
  next: { tier: GoalTierType; missing: number } | null;
  gateOk: boolean;
  gatesFailed: string[];
  status: GoalBonusStatusType;
  payees: GoalBonusPayeeType[];
};

export type GoalSeriesPointType = { day: string; actual: number | null; ideal: number };

export type GoalResolvedSubjectType = { code: string; idsubject: number; name: string };

export type GoalHistoryType = {
  start: string;
  end: string;
  target: number;
  actual: number;
  pct: number;
  achieved: number;
  subjects: number;
  closed: boolean;
};

export type GoalTotalsType = {
  target: number;
  actual: number;
  pct: number;
  projection: number;
  projectionPct: number;
  subjects: number;
  achieved: number;
  ontrack: number;
  atrisk: number;
  behind: number;
  bonus: number;
};

export type GoalBoardType = {
  goal: GoalType;
  metric: GoalMetricDefType;
  period: GoalPeriodInfoType;
  previous: string | null;
  next: string | null;
  totals: GoalTotalsType;
  rows: GoalProgressType[];
  series: GoalSeriesPointType[];
  history: GoalHistoryType[];
  hideAmounts: boolean;
  permissions: { manage: boolean; capture: boolean };
};

export type GoalListItemType = Omit<GoalType, "filters" | "targets" | "tiers" | "gates" | "components"> & {
  current: GoalPeriodInfoType;
  totals: GoalTotalsType;
};

export type GoalDocumentKindType =
  | "sale"
  | "credit"
  | "quote"
  | "payment"
  | "activity"
  | "stop"
  | "entry"
  | "component";

export type GoalDocumentType = {
  kind: GoalDocumentKindType;
  id: number;
  date: string;
  folio: string;
  customer: string;
  value: number;
  weight: number;
  concept: string;
};

export type GoalEntryType = {
  idgent: number;
  idgoal: number;
  idsubject: number;
  subjectname: string;
  date: string;
  value: number;
  concept: string;
  status: number;
  createdbyname: string;
  createdat: string;
  cancelledbyname: string;
  cancelledat: string | null;
};

export type MyGoalScopeType = "self" | "team" | "customers";

export type MyGoalItemType = {
  goal: Pick<
    GoalType,
    "idgoal" | "name" | "metric" | "unit" | "direction" | "period" | "visibility" | "subject"
  >;
  metric: GoalMetricDefType;
  scope: MyGoalScopeType;
  period: GoalPeriodInfoType;
  me: GoalProgressType | null;
  rows: GoalProgressType[];
  hideAmounts: boolean;
};

export type MyGoalsType = {
  self: MyGoalItemType[];
  team: MyGoalItemType[];
  customers: MyGoalItemType[];
};

export type GoalSuggestType = {
  idsubject: number;
  base: number;
  target: number;
};

export type MembershipDurationUnitType = "day" | "week" | "month" | "year";

export type ProductMembershipType = {
  enabled: boolean;
  durationvalue: number;
  durationunit: MembershipDurationUnitType;
  visits: number;
  allowgeneric: boolean;
  freezedays: number;
  online: boolean;
};

export type MembershipDenyReasonType =
  | "unpaid"
  | "frozen"
  | "novisits"
  | "notstarted"
  | "expired"
  | "nomembership";

export type MembershipRowType = {
  idms: number;
  idparty: number;
  partyname: string;
  partycode: string;
  partyphoto: string;
  generic: boolean;
  idprod: number;
  prodname: string;
  idcmp: number;
  idor: number;
  dueidor: number;
  dueidparty: number;
  folio: string;
  startdate: string;
  enddate: string;
  daysleft: number;
  visits: number;
  visitsused: number;
  status: number;
  statusname: string;
  totaldue: number;
  createdat: string;
  createdbyname: string;
  cancelledat: string | null;
  cancelledbyname: string;
  cancelobs: string;
  enteredtoday: boolean;
  frozenfrom: string | null;
  frozento: string | null;
  freezereason: string;
  freezeleft: number | null;
};

export type MembershipAccessType = {
  allowed: boolean;
  reason: MembershipDenyReasonType | null;
  membership: MembershipRowType | null;
  enteredtoday: boolean;
};

export type MemberCardType = {
  idparty: number;
  name: string;
  code: string;
  photo: string;
  phone: string;
  email: string;
  access: MembershipAccessType;
  memberships: MembershipRowType[];
  lastaccess: string | null;
};

export type AccessLogSourceType = "manual" | "qr" | "card" | "device" | "remote";

export type AccessLogReasonType = MembershipDenyReasonType | "unknown" | "device";

export type AccessDirectionType = "in" | "out";

export type AccessLogRowType = {
  idalog: number;
  idparty: number;
  partyname: string;
  partyphoto: string;
  idms: number;
  prodname: string;
  status: number;
  statusname: string;
  reason: AccessLogReasonType | "";
  source: AccessLogSourceType;
  notes: string;
  username: string;
  devicename: string;
  direction: AccessDirectionType;
  createdat: string;
};

export type MembershipCheckinResultType = {
  log: AccessLogRowType;
  card: MemberCardType | null;
};

export type MembershipKpisType = {
  active: number;
  expiring: number;
  expired: number;
  withdue: number;
  entriestoday: number;
  deniedtoday: number;
};

export type MembershipPlanRowType = ProductMembershipType & {
  idprod: number;
  prodcode: string;
  prodname: string;
  active: number;
};

export type MembershipsStatusType = {
  enabled: boolean;
  access: boolean;
  actions: Record<string, boolean>;
  expiringdays: number;
  doors: AccessDoorType[];
};

export type MemberCredentialType = { token: string; code: string; name: string };

export type MemberInviteType = {
  link: string;
  expires: string;
  name: string;
  code: string;
  phone: string;
  email: string;
  account: string;
  panelactive: boolean;
};

export type MembershipPortalSettingsType = {
  idcmp: number;
  idwh: number;
  series: string;
  pricelist: number;
  idaccount: number;
  idmail: number;
};

export type MembershipPortalConfigType = {
  settings: MembershipPortalSettingsType;
  stripe: boolean;
  panelactive: boolean;
  onlineplans: number;
  mailboxes: { id: number; label: string }[];
};

export type MembershipRecurringRowType = {
  idmsr: number;
  idparty: number;
  partyname: string;
  idprod: number;
  prodname: string;
  cardbrand: string;
  cardlast4: string;
  amount: number;
  currency: string;
  nextdate: string | null;
  lasterror: string;
  status: number;
  statusname: string;
  createdat: string;
  cancelobs: string;
};

export type MembershipChargeRowType = {
  idmsc: number;
  idparty: number;
  partyname: string;
  prodname: string;
  source: "checkout" | "recurring";
  amount: number;
  currency: string;
  folio: string;
  error: string;
  status: number;
  statusname: string;
  createdat: string;
};

export type MemberPortalMembershipType = {
  idms: number;
  idprod: number;
  plan: string;
  startdate: string;
  enddate: string;
  daysleft: number;
  visits: number;
  visitsused: number;
  status: number;
  totaldue: number;
  frozenfrom: string | null;
  frozento: string | null;
};

export type MemberPortalPlanType = {
  idprod: number;
  name: string;
  durationvalue: number;
  durationunit: MembershipDurationUnitType;
  visits: number;
  amount: number;
  currency: string;
  current: boolean;
  recurring: boolean;
};

export type MemberPortalRecurringType = {
  idprod: number;
  plan: string;
  cardbrand: string;
  cardlast4: string;
  amount: number;
  currency: string;
  nextdate: string | null;
  lasterror: string;
  status: number;
};

export type MemberPortalType = {
  linked: boolean;
  name: string;
  code: string;
  allowed: boolean;
  reason: MembershipDenyReasonType | null;
  memberships: MemberPortalMembershipType[];
  plans: MemberPortalPlanType[];
  recurring: MemberPortalRecurringType | null;
};

export type MemberPortalVisitType = {
  idalog: number;
  createdat: string;
  direction: AccessDirectionType;
};

export type MemberPortalQrType = { tokens: string[]; stepms: number; elapsedms: number };

export type MemberPortalCheckoutType = {
  status: "paid" | "pending" | "expired" | "saved";
  url: string;
};

export type AccessDoorType = { iddev: number; name: string; online: boolean };

export type AccessGatewayRowType = {
  idgw: number;
  name: string;
  online: boolean;
  paired: boolean;
  version: string;
  update: string;
  platform: string;
  hostname: string;
  lastseen: string | null;
  devices: number;
};

export type AccessGatewayKeyType = { idgw: number; code: string; minutes: number };

export type AccessDeviceFormType = {
  iddev?: number;
  idgw: number;
  name: string;
  brand: string;
  host: string;
  port: number;
  https: boolean;
  username: string;
  password: string;
  door: number;
  direction: AccessDirectionType;
  autoopen: boolean;
};

export type AccessDeviceRowType = Omit<AccessDeviceFormType, "iddev" | "password"> & {
  iddev: number;
  gatewayname: string;
  gatewayonline: boolean;
  model: string;
  serial: string;
  firmware: string;
  online: boolean;
  error: string;
  drift: number;
  lastseen: string | null;
  synced: number;
  pending: number;
  rejected: number;
};

export type AccessDeviceTestType = {
  model: string;
  serial: string;
  firmware: string;
  drift: number;
};

export type AccessFoundDeviceType = {
  host: string;
  port: number;
  model: string;
  serial: string;
  mac: string;
  activated: boolean;
};

export type AccessControlType = {
  gateways: AccessGatewayRowType[];
  devices: AccessDeviceRowType[];
};

export type AccessCredentialTypeType = "card" | "face" | "fingerprint";

export type AccessCredentialRowType = {
  idcred: number;
  type: AccessCredentialTypeType;
  code: string;
  finger: number;
  devicename: string;
  createdat: string;
  username: string;
};

export type AccessCredentialsType = {
  rows: AccessCredentialRowType[];
  devices: { iddev: number; name: string; status: number; error: string }[];
  doors: AccessDoorType[];
};

export type AnalystCellFormat = "text" | "date" | "amount" | ValueFormat;
export type AnalystRangeType = { from: string; to: string };

export type AnalystFilterType = {
  field: string;
  values: (string | number)[];
  exclude?: boolean;
};

export type AnalystMetricInfoType = {
  key: string;
  label: string;
  unit: "money" | "count" | "quantity" | "percent";
  definition: string;
};

export type AnalystSourceType = {
  metrics: AnalystMetricInfoType[];
  range: AnalystRangeType;
  compare?: AnalystRangeType;
  filters: AnalystFilterType[];
  filterText: { label: string; values: string[]; exclude?: boolean }[];
  notes: string[];
  tool: string;
  input: Record<string, unknown>;
};

export type AnalystShowType = {
  kind: "kpis" | "chart" | "table";
  title: string;
  chart?: "bar" | "line" | "area";
  metrics?: string[];
  part?: string;
};

type AnalystBlockBase = {
  title: string;
  source?: AnalystSourceType;
  show?: AnalystShowType;
};

export type AnalystTableBlockType = AnalystBlockBase & {
  type: "table";
  columns: { key: string; label: string; format?: AnalystCellFormat }[];
  total?: number;
  rows: Record<string, string | number | null>[];
};

export type AnalystChartBlockType = AnalystBlockBase & {
  type: "chart";
  chart: "bar" | "line" | "area";
  layout?: "horizontal" | "vertical";
  bridge?: boolean;
  xKey: string;
  series: { key: string; label: string; dashed?: boolean }[];
  band?: { low: string; high: string; label: string };
  format?: ValueFormat;
  data: Record<string, string | number | null>[];
};

export type AnalystKpiType = {
  key: string;
  label: string;
  value: number | null;
  format: ValueFormat;
  decimals?: number;
  low?: number;
  high?: number;
  previous?: number | null;
  change?: number | null;
  changeUnit?: "percent" | "points";
  goodWhen: "up" | "down" | "neutral";
};

export type AnalystKpisBlockType = AnalystBlockBase & {
  type: "kpis";
  items: AnalystKpiType[];
};

export type AnalystBlockType =
  | AnalystTableBlockType
  | AnalystChartBlockType
  | AnalystKpisBlockType;

export type AnalystPartType = { type: "text"; text: string } | AnalystBlockType;

export type AnalystMessageStatusType = "streaming" | "done" | "stopped" | "error";

export type AnalystMessageType = {
  id: string;
  role: "user" | "assistant";
  createdAt: string;
  parts: AnalystPartType[];
  suggestions?: string[];
  status?: AnalystMessageStatusType;
  statusText?: string;
  errorText?: string;
  unverified?: string[];
};

export type AnalystThreadItemType = {
  idath: number;
  title: string;
  createdat: string;
  updatedat: string;
  running: boolean;
};

export type AnalystThreadType = AnalystThreadItemType & {
  messages: AnalystMessageType[];
};

export type AnalystEventType = {
  type: "analyst_event" | "aura_event";
  idath: number;
  status?: string;
  finished?: boolean;
};

export type AuraFactType = {
  label: string;
  value: string | number | null;
  format?: AnalystCellFormat;
};

export type AuraCustomerBlockType = {
  type: "customer";
  name: string;
  subtitle: string;
  facts: AuraFactType[];
};

export type AuraProposalKind =
  | "sale"
  | "invoice"
  | "expense"
  | "customer"
  | "activity"
  | "log"
  | "email";

export type AuraStampType = {
  state: "stamped" | "stamping" | "review" | "failed" | "cancelled";
  uuid?: string;
  reason?: string;
};

export type AuraProposalStateType = {
  status:
    | "pending"
    | "running"
    | "done"
    | "cancelled"
    | "expired"
    | "changed"
    | "replaced"
    | "review";
  expiresat: string;
  folio?: string;
  iddoc?: number;
  stamp?: AuraStampType;
};

export type AuraProposalBlockType = AuraProposalStateType & {
  type: "proposal";
  id: string;
  ref: string;
  replaces?: string;
  kind: AuraProposalKind;
  doctype?: number;
  title: string;
  name: string;
  facts: AuraFactType[];
  lines?: Pick<AnalystTableBlockType, "columns" | "rows">;
  totals?: AuraFactType[];
  body?: string;
  notices?: string[];
};

export type AuraBlockType = AnalystBlockType | AuraCustomerBlockType;

export type AuraAttachmentType = {
  name: string;
  size: number;
  mime: string;
  path: string;
  pages?: number;
  rows?: number;
  totalrows?: number;
};

export type AuraMessageType = Omit<AnalystMessageType, "parts"> & {
  parts: (
    | { type: "text"; text: string }
    | AuraBlockType
    | AuraProposalBlockType
  )[];
  analyst?: string;
  attachments?: AuraAttachmentType[];
  filefigures?: string[];
};

export type AuraThreadType = AnalystThreadItemType & {
  messages: AuraMessageType[];
};

export type AuraAccessType = {
  configured: boolean;
  usedPercent: number;
  starters: string[];
};

export type AnalystSavedType = {
  idasv: number;
  title: string;
  createdat: string;
};

export type AnalystAccessType = {
  allowed: boolean;
  configured: boolean;
  starters: string[];
};

export type AnalystDocumentType = {
  id: number;
  kind: string;
  date: string;
  folio: string;
  party: string;
  value: number;
};

export type AnalystDocumentsType = {
  metric: AnalystMetricInfoType;
  range: AnalystRangeType;
  table: "orders" | "payments" | "purchaseorders";
  documents: AnalystDocumentType[];
  count: number;
  truncated: boolean;
};

export type AnalystCatalogMetricType = AnalystMetricInfoType & {
  dimensions: string[];
  snapshot: boolean;
};

export type AnalystCalculationType = {
  key: string;
  group: string;
  label: string;
  purpose: string;
  method: string;
  needs?: string;
  technique?: string;
  formulas?: string[];
};

export type AnalystCatalogType = {
  today: string;
  calculations: AnalystCalculationType[];
  metrics: AnalystCatalogMetricType[];
  dimensions: { key: string; label: string }[];
  granularities: string[];
};

export type AnalystDimensionValueType = { id: string | number; name: string };

export type AnalystDrillType = {
  name: string;
  filters: (AnalystDimensionValueType & { field: string })[];
  range: AnalystRangeType;
};

export type AnalystExploreType = {
  source: AnalystSourceType;
  blocks: AnalystBlockType[];
  drill: AnalystDrillType[];
};

export type AnalystFindingType = {
  idafi: number;
  week: string;
  kind: "change" | "risk";
  tone: "good" | "bad" | "neutral";
  falling: boolean;
  impact: number;
  title: string;
  detail: string;
  question: string;
  block?: AnalystBlockType;
  explore?: {
    metric: string;
    range: AnalystRangeType;
    filter?: AnalystDimensionValueType & { field: string };
  };
};

export type AnalystFindingsType = {
  week: string;
  reviewed: boolean;
  findings: AnalystFindingType[];
  notify: boolean;
  email: boolean;
  mailReady: boolean;
};

export type PermissionTargetType = "user" | "profile";

/** 0 según perfil (o sin acceso), 1 permitido, 2 bloqueado. */
export type PermissionAccessType = 0 | 1 | 2;

export type PermissionActionDefType = {
  label: string;
  fields?: ActionFieldType[];
  danger?: boolean;
};

export type PermissionGrantType = {
  access: PermissionAccessType;
  actions: Record<string, ActionUserValueType>;
};

export type PermissionMenuType = {
  idmm: number;
  group: string;
  idmm2: number;
  name: string;
  link: string;
  actions: Record<string, PermissionActionDefType>;
};

export type PermissionMenuGrantType = PermissionMenuType & {
  own: PermissionGrantType;
  profile: PermissionGrantType | null;
};

export type PermissionTargetInfoType = {
  target: PermissionTargetType;
  id: number;
  name: string;
  username: string;
  idprofile: number;
  profileName: string;
  /** Usuarios activos que tienen el perfil. */
  users: number;
};

export type TargetPermissionsType = PermissionTargetInfoType & {
  menus: PermissionMenuGrantType[];
};

export type MenuPermissionsEntryType = PermissionTargetInfoType & {
  own: PermissionGrantType;
  profile: PermissionGrantType | null;
};

export type MenuPermissionsType = {
  menu: PermissionMenuType;
  users: MenuPermissionsEntryType[];
  profiles: MenuPermissionsEntryType[];
};

export type PermissionChangeType = {
  target: PermissionTargetType;
  id: number;
  idmm2: number;
  access?: PermissionAccessType;
  actions?: Record<string, ActionUserValueType>;
};

export type TaxRegimeType =
  | "resicoPf"
  | "resicoPm"
  | "general"
  | "business"
  | "other";

export type TaxConceptType =
  | "incomeCash"
  | "incomeInvoiced"
  | "creditNotes"
  | "exemptIncome"
  | "expensesPaid"
  | "investments"
  | "notDeductible"
  | "vatCredit"
  | "payroll"
  | "withheldByClients"
  | "withheldToOthers"
  | "openExpenses"
  | "openSales"
  | "cancelledSuppliers";

export type TaxLineType = {
  key: string;
  op: "base" | "add" | "sub" | "rate" | "subtotal" | "total" | "info";
  amount: number;
  format?: "percent" | "factor";
  concept?: TaxConceptType;
  /** Suma de enero al mes consultado. */
  cumulative?: boolean;
};

export type TaxSettingsType = {
  coefficient: number | null;
  /** Coeficiente de enero y febrero; vacío = el mismo de todo el año. */
  coefficientPrev: number | null;
  losses: number;
  prevIncome: number | null;
  prevDeductions: number | null;
  vatCredit: number;
  vatFlat: boolean;
  limitsExempt: boolean;
};

export type TaxPeriodType = {
  otherIncome: number;
  otherDeductions: number;
  ptu: number;
  otherVat: number;
  otherIsr: number;
  isrPaid: number | null;
  vatPaid: number | null;
  whPaid: number | null;
  filedAt: string;
  notes: string;
};

export type TaxMonthType = {
  month: number;
  partial: boolean;
  cfdis: number;
  dueDate: string;
  isr: {
    amount: number | null;
    missing?: "coefficient";
    lines: TaxLineType[];
  };
  vat: { amount: number; credit: number; lines: TaxLineType[] };
  withholdings: { amount: number; lines: TaxLineType[] };
  total: number | null;
  period: TaxPeriodType;
};

export type TaxRecommendationType = {
  key: string;
  level: "danger" | "warning" | "info";
  amount?: number;
  count?: number;
  params?: Record<string, string | number>;
  /** CFDI que respaldan el aviso. */
  concept?: TaxConceptType;
  cumulative?: boolean;
  docs?: { type: "order" | "payment"; id: number; folio: string; amount: number }[];
};

export type TaxSummaryType = {
  idcmp: number;
  cmpname: string;
  cmprfc: string;
  regimeCode: number;
  regime: TaxRegimeType;
  year: number;
  month: number;
  years: number[];
  tariffYear: number;
  vatFlatAvailable: boolean;
  canEdit: boolean;
  settings: TaxSettingsType;
  months: TaxMonthType[];
  recommendations: TaxRecommendationType[];
  data: {
    cfdis: number;
    pending: number;
    unreadable: number;
    lastIssued: string;
    lastReceived: string;
    syncedTo: string;
    autoDownload: boolean;
    hasFiel: boolean;
  };
};

export type TaxConceptRowType = {
  idscf: number;
  uuid: string;
  cfditype: string;
  folio: string;
  date: string;
  name: string;
  rfc: string;
  /** Factura que paga o corrige este CFDI. */
  source: string;
  base: number;
  vat: number;
  withheld: number;
  reason: "" | "s01" | "personal" | "cash";
};

export type TaxImportResultType = {
  files: number;
  imported: number;
  known: number;
  otherRfc: number;
  failed: number;
};

export type BankLineMatchType =
  | "registered"
  | "exact"
  | "probable"
  | "ambiguous"
  | "none";

export type BankLineReasonType =
  | "registered"
  | "otheraccount"
  | "folio"
  | "uuid"
  | "number"
  | "rfc"
  | "alias"
  | "name"
  | "amount";

export type BankLineViewType = "pending" | "done" | "withdrawals" | "discarded";

export type BankLineDocType = {
  iddoc: number;
  folio: string;
  date: string;
  duedate: string;
  totaldue: number;
  amount: number;
  /** Factura PPD timbrada: al cobrarla toca complemento de pago. */
  complement: boolean;
};

export type BankLineOptionType = {
  kind: "link" | "payment";
  reason: BankLineReasonType;
  idpay: number;
  idaccmov: number;
  idparty: number;
  partyname: string;
  folio: string;
  date: string;
  detail: string;
  docs: BankLineDocType[];
};

export type BankLineType = {
  idline: number;
  idstatement: number;
  row: number;
  date: string;
  concept: string;
  reference: string;
  payer: string;
  payerrfc: string;
  amount: number;
  balance: number | null;
  payform: string;
  status: number;
  action: "" | "link" | "payment" | "deposit";
  /** Se parece a un movimiento de otro archivo con el mismo importe y fecha. */
  similar: boolean;
  match: BankLineMatchType | "";
  options: BankLineOptionType[];
  idparty: number;
  partyname: string;
  idpay: number;
  payfolio: string;
  docs: string;
  username: string;
  updatedat: string;
};

export type BankStatementType = {
  idstatement: number;
  filename: string;
  template: string;
  from: string;
  to: string;
  opening: number | null;
  closing: number | null;
  repeated: number;
  skipped: { row: number; text: string }[];
  lines: number;
  deposits: number;
  withdrawals: number;
  pending: number;
  done: number;
  username: string;
  createdat: string;
};

export type BankStatementUploadType = {
  idstatement: number;
  added: number;
  repeated: number;
  similar: number;
  deposits: number;
  withdrawals: number;
  skipped: { row: number; text: string }[];
  checked: boolean;
};

/** Un movimiento leído de un PDF, con los importes tal como están impresos. */
export type BankPdfRowType = {
  date: string;
  concept: string;
  reference: string;
  payer: string;
  payerrfc: string;
  deposit: string;
  withdrawal: string;
  balance: string;
};

export type BankPdfPageType = {
  from: string;
  to: string;
  opening: string;
  closing: string;
  headers: string[];
  rows: BankPdfRowType[];
  /** La página se leyó como imagen y no desde su texto. */
  visual: boolean;
};

export type BankPayerAliasType = {
  idalias: number;
  alias: string;
  idparty: number;
  partyname: string;
  username: string;
};

export type BankLineApplyType = {
  idline: number;
  action: "link" | "payment" | "deposit";
  idpay?: number;
  idaccmov?: number;
  docs?: { iddoc: number; amount: number }[];
  payform?: string;
  stamp?: boolean;
  remember?: string;
  /** Se cobra aunque ya haya un ingreso igual registrado. */
  confirmed?: boolean;
};

export type BankApplyResultType = {
  applied: number;
  linked: number;
  payments: number;
  deposits: number;
  total: number;
  stamped: number;
  stampErrors: { payment: string; message: string }[];
  failed: { idline: number; message: string; code: string }[];
};

/** Datos con los que el SAT identifica un CFDI: los mismos del código QR. */
export type SatCheckRequestItem = {
  uuid: string;
  re: string;
  rr: string;
  tt: string;
  fe: string;
};

export type SatCheckState = "valid" | "cancelled" | "notfound" | "error";

export type SatCheckResult = {
  uuid: string;
  state: SatCheckState;
  cancelable: string;
  cancelStatus: string;
  /** Lista 69-B del SAT (EFOS). Vacío si el SAT no lo informó. */
  blacklist: "listed" | "clear" | "";
};
