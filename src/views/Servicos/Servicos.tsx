import { Flex, Text, Span, Button } from '@nexpy/design-system'
import styles from './Servicos.module.css'
import Service_Card from '@/components/Services_Card/Service_Card'
import { LuDatabase, LuGauge, LuLayers, LuShieldCheck } from 'react-icons/lu'
import { useRouter } from 'next/router'

export default function Servicos() {
    const router = useRouter()
  return (
    <>
      <Flex
        className={styles.pageEnter}
        direction='column'
        p='6.4rem 3.2rem'
        m='0 7.4rem'
        gap='3.2rem'
      >
        <Flex direction='column' gap='2.4rem'>
          <Flex direction='column' gap='0.4rem'>
            <Text
              fontSize='2.6rem !important'
              lineHeight='3.2rem !important'
              letterSpacing='-0.025rem !important'
              fontWeight='700'
              color='InverseSurface'
            >
              <Span
                fontSize='2rem !important'
                lineHeight='2.8rem !important'
                letterSpacing='0rem !important'
                fontWeight='600'
                color='Secondary'
                fontFamily='Inter, sans-serif'
              >
                /{' '}
              </Span>
              Serviços
            </Text>
            <Text
              fontSize='1.4rem !important'
              lineHeight='2rem !important'
              letterSpacing='0rem !important'
              fontWeight='400'
              color='DarkSurface'
            >
              Soluções sob medida de ponta a ponta — da arquitetura de APIs e bancos de dados até interfaces responsivas de alto desempenho.
            </Text>
          </Flex>
          <Flex className={styles.serviceGrid} display='grid' w='100%' gap='2.4rem'>
            <Service_Card
            icon={LuLayers}
            title= 'Aplicações Web Full Stack'
            subtitle= 'Desenvolvimento completo de sistemas SaaS, painéis administrativos e portais corporativos com React, Next.js e TypeScript.'
            details_Text={[
                'Autenticação segura e controle de acesso',
                'Responsividade completa para desktop e mobile',
            ]}
            />
            <Service_Card
            icon={LuDatabase}
            title= 'APIs & Arquitetura Backend'
            subtitle= 'Construção de APIs RESTful escaláveis, integrações de pagamento e modelagem de bancos relacionais com Node.js, Java e PostgreSQL.'
            details_Text={[
                'Documentação clara e testes automatizados',
                'Consultas otimizadas e baixa latência',
            ]}
            />
            <Service_Card
            icon={LuGauge}
            title= 'Otimização & Refatoração'
            subtitle= 'Auditoria de código legado, melhoria de Core Web Vitals, migração para TypeScript e redução de gargalos em produção.'
            details_Text={[
                'Diagnóstico técnico com métricas reais',
                'Modularização e manutenção simplificada',
            ]}
            />
            <Service_Card
            icon={LuShieldCheck}
            title= 'Deploy & Consultoria Técnica'
            subtitle= 'Configuração de ambientes com Docker, pipelines de CI/CD, monitoramento e apoio técnico para times de produto.'
            details_Text={[
                'Automação de build e entrega contínua',
                'Revisão de arquitetura e code review',
            ]}
            />
          </Flex>
          <Flex
        p='3.2rem'
        gap='3.2rem'
        bg='SurfaceContainerLow'
        justifyContent='space-between'
        border='solid 1px'
        borderColor='SurfaceVariant'
        borderRadius='0.8rem'
          >
            <Flex
            direction='column'
            gap='0.4rem'

            >
                <Text
                fontSize='2rem !important'
                lineHeight='2.8rem !important'
                letterSpacing='0rem !important' 
                fontWeight='600'
                color='InverseSurface'
                >Tem um projeto ou vaga em mente?</Text>
                <Text
                fontSize='1.6rem !important'
                lineHeight='2.4rem !important'
                letterSpacing='0rem !important'
                fontWeight='400'
                color='DarkSurface'
                >Vamos conversar sobre escopo, prazos e arquitetura ideal para o seu produto.</Text>
                
            </Flex>
            <Button
                onClick={() => router.push('/contato')}
                bg='PrimaryContainer'
                p='1.2rem 2.4rem !important'
                borderRadius='5rem'
                justifyContent='center'
                alignItems='center'
                cursor='pointer'
                display='inline-flex'
                className={styles.primaryButton}
              >
                Solicitar Orçamento
                <svg
                  aria-hidden='true'
                  className={styles.primaryIcon}
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.8'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='M5 12h14' />
                  <path d='m12 5 7 7-7 7' />
                </svg>
              </Button>
          </Flex>
        </Flex>
      </Flex>
    </>
  )
}
