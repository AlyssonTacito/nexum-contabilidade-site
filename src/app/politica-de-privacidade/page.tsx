import { Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Política de privacidade",
  description: "Saiba como a NEXUM Contabilidade coleta, utiliza e protege os dados pessoais, de acordo com a LGPD.",
  path: "/politica-de-privacidade",
});

const UPDATED = "10 de dezembro de 2026";

export default function PrivacidadePage() {
  const c = site.contact;
  return (
    <>
      <PageHero
        eyebrow="LGPD"
        title="Política de privacidade"
        lead={`Última atualização: ${UPDATED}.`}
        crumbs={[{ name: "Política de privacidade", path: "/politica-de-privacidade" }]}
      />
      <section className="section">
        <div className="container article__container">
          <p className="notice" style={{ marginBottom: "2.5rem" }}>
            <Info size={18} aria-hidden="true" />
            <span>
              Modelo de política elaborado com base na Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Revise o texto
              com a assessoria jurídica da empresa e complete os dados do controlador antes da publicação.
            </span>
          </p>
          <div className="prose">
            <h2>1. Quem somos</h2>
            <p>
              Esta política se aplica ao site da {site.legalName}
              {site.cnpj ? `, inscrita no CNPJ ${site.cnpj}` : ""}, que atua como controladora dos dados pessoais
              coletados por meio deste site. Contato: {c.email}.
            </p>

            <h2>2. Quais dados coletamos</h2>
            <p>Coletamos apenas os dados necessários para responder às suas solicitações:</p>
            <ul>
              <li>
                <strong>Formulário de contato:</strong> nome, nome da empresa (opcional), e-mail, telefone, perfil do
                negócio, serviço de interesse e mensagem.
              </li>
              <li>
                <strong>Simulador de perfil empresarial:</strong> as respostas permanecem no seu navegador e só são
                compartilhadas se você optar por enviá-las pelo WhatsApp.
              </li>
              <li>
                <strong>Dados técnicos:</strong> endereço IP, utilizado de forma temporária para proteção contra spam e
                abuso do formulário.
              </li>
            </ul>

            <h2>3. Para que usamos os dados</h2>
            <ul>
              <li>Responder ao seu contato e enviar propostas solicitadas;</li>
              <li>Prestar os serviços contratados;</li>
              <li>Cumprir obrigações legais e regulatórias;</li>
              <li>Garantir a segurança do site e prevenir fraudes.</li>
            </ul>

            <h2>4. Bases legais</h2>
            <p>
              Tratamos os dados com base no seu consentimento (art. 7º, I, LGPD), em procedimentos preliminares
              relacionados a contrato a seu pedido (art. 7º, V), no cumprimento de obrigação legal (art. 7º, II) e no
              legítimo interesse para segurança do site (art. 7º, IX).
            </p>

            <h2>5. Armazenamento e compartilhamento</h2>
            <p>
              As mensagens enviadas pelo formulário são encaminhadas por e-mail à nossa equipe por meio de um provedor de
              envio de e-mails. O site não mantém banco de dados com as mensagens. Não vendemos nem compartilhamos dados
              pessoais com terceiros para fins de marketing.
            </p>
            <p>
              Ao clicar em links do WhatsApp, Instagram ou Google Maps, você será direcionado a serviços de terceiros,
              que possuem políticas de privacidade próprias.
            </p>

            <h2>6. Por quanto tempo guardamos</h2>
            <p>
              Os dados de contato são mantidos pelo tempo necessário para atender à solicitação e, em caso de
              contratação, pelo prazo exigido pela legislação aplicável.
            </p>

            <h2>7. Seus direitos</h2>
            <p>Você pode, a qualquer momento, solicitar:</p>
            <ul>
              <li>Confirmação e acesso aos seus dados;</li>
              <li>Correção de dados incompletos ou desatualizados;</li>
              <li>Anonimização, bloqueio ou eliminação de dados desnecessários;</li>
              <li>Revogação do consentimento;</li>
              <li>Informações sobre compartilhamento.</li>
            </ul>
            <p>
              Para exercer seus direitos, entre em contato pelo e-mail <a href={`mailto:${c.email}`}>{c.email}</a>.
            </p>

            <h2>8. Cookies</h2>
            <p>
              Este site não utiliza cookies de publicidade ou rastreamento. Caso ferramentas de análise sejam adicionadas
              no futuro, esta política será atualizada e, quando necessário, solicitaremos o seu consentimento.
            </p>

            <h2>9. Segurança</h2>
            <p>
              Adotamos medidas técnicas como conexão criptografada (HTTPS), validação de dados, proteção contra spam e
              restrição de acesso às informações recebidas.
            </p>

            <h2>10. Alterações</h2>
            <p>Esta política pode ser atualizada periodicamente. A data da última revisão é indicada no topo da página.</p>
          </div>
        </div>
      </section>
    </>
  );
}
