import { Button, Flex, Text, Span, Form, Label, Select } from "@nexpy/design-system";
import type { FormEvent } from 'react'

import { MdOutlineEmail } from "react-icons/md";
import { CgWorkAlt } from "react-icons/cg";
import { FaCode } from "react-icons/fa6";

import { customTheme } from '@/theme/theme'
import { useForm } from 'react-hook-form'
import styles from './Contato.module.css'
import { FiSend } from "react-icons/fi";


export default function Contato() {

type FormValues = {
    select: string
}

const options = [
  { label: 'Novo Projeto / Freelance', value: 'Novo Projeto / Freelance' },
  { label: 'Oportunidade de vaga', value: 'Oportunidade de vaga' },
  { label: 'Consultoria técnica', value: 'Consultoria técnica' },
]

const { control } = useForm<FormValues>({
  defaultValues: { select: '' },
})

const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault()

  const formData = new FormData(event.currentTarget)
  const name = String(formData.get('name') ?? '')
  const email = String(formData.get('email') ?? '')
  const subject = String(formData.get('select') ?? 'Contato pelo portfólio')
  const message = String(formData.get('message') ?? '')
  const body = `Nome: ${name}\nE-mail: ${email}\nAssunto: ${subject}\n\nMensagem:\n${message}`
  const mailto = `mailto:contato@luanschwartz.dev?subject=${encodeURIComponent(`Contato pelo portfólio: ${subject}`)}&body=${encodeURIComponent(body)}`

  window.location.href = mailto
}
    return (
        <>
        <Flex
        className={styles.pageEnter}
        p='6.4rem 3.2rem'
        m='0 7.4rem'
        gap='3.2rem'
        display='grid'
        style={{
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)',
            alignItems: 'start',
        }}>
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
            Contato
          </Text>
          <Text
              fontSize='1.4rem !important'
              lineHeight='2rem !important'
              letterSpacing='0rem !important'
              fontWeight='400'
              color='DarkSurface'
            >
              Aberto para oportunidades Full Stack, projetos freelance e consultoria técnica. Envie uma mensagem ou fale diretamente pelos canais abaixo.
            </Text>
            </Flex>

            <Flex direction='column' gap='1.6rem'>
                <Flex 
                p='1.6rem' 
                gap='1.6rem'
                borderRadius='1.2rem'
                bg='SurfaceContainerLow'
                border='1px solid'
                borderColor='SurfaceVariant'
                >
                    <Flex
                    bg='SurfaceContainerHigh'
                    justifyContent='center'
                    alignItems='center'
                    w='4rem'
                    h='4rem'
                    borderRadius='0.6rem'
                    >
                        <MdOutlineEmail
                            color={customTheme.colors.Secondary}
                            size='2rem'
                            />
                    </Flex>
                    <Flex direction='column' gap='0.5rem'>

                    <Text
                    fontSize='1.3rem !important'
                    lineHeight='1.8rem !important'
                    letterSpacing='0.02rem !important'
                    fontWeight='500'
                    color='InverseSurface'
                    >E-mail direto
                    </Text>

                    <Text
                    fontSize='1.4rem !important'
                    lineHeight='2rem !important'
                    letterSpacing='0rem !important'
                    fontWeight='400'
                    color='DarkSurface'
                    >contato@luanschwartz.dev
                    </Text>

                    </Flex>
                </Flex>
                <Flex 
                p='1.6rem' 
                gap='1.6rem'
                borderRadius='1.2rem'
                bg='SurfaceContainerLow'
                border='1px solid'
                borderColor='SurfaceVariant'
                >
                    <Flex
                    bg='SurfaceContainerHigh'
                    justifyContent='center'
                    alignItems='center'
                    w='4rem'
                    h='4rem'
                    borderRadius='0.6rem'
                    >
                        <CgWorkAlt
                            color={customTheme.colors.Secondary}
                            size='2rem'
                            />
                    </Flex>
                    <Flex direction='column' gap='0.5rem'>

                    <Text
                    fontSize='1.3rem !important'
                    lineHeight='1.8rem !important'
                    letterSpacing='0.02rem !important'
                    fontWeight='500'
                    color='InverseSurface'
                    >Linkedin
                    </Text>

                    <Text
                    fontSize='1.4rem !important'
                    lineHeight='2rem !important'
                    letterSpacing='0rem !important'
                    fontWeight='400'
                    color='DarkSurface'
                    >linkedin.com/in/luanschwartz-dev/
                    </Text>

                    </Flex>
                </Flex>
                <Flex 
                p='1.6rem' 
                gap='1.6rem'
                borderRadius='1.2rem'
                bg='SurfaceContainerLow'
                border='1px solid'
                borderColor='SurfaceVariant'
                >
                    <Flex
                    bg='SurfaceContainerHigh'
                    justifyContent='center'
                    alignItems='center'
                    w='4rem'
                    h='4rem'
                    borderRadius='0.6rem'
                    >
                        <FaCode
                            color={customTheme.colors.Secondary}
                            size='2rem'
                            />
                    </Flex>
                    <Flex direction='column' gap='0.5rem'>

                    <Text
                    fontSize='1.3rem !important'
                    lineHeight='1.8rem !important'
                    letterSpacing='0.02rem !important'
                    fontWeight='500'
                    color='InverseSurface'
                    >GitHub
                    </Text>

                    <Text
                    fontSize='1.4rem !important'
                    lineHeight='2rem !important'
                    letterSpacing='0rem !important'
                    fontWeight='400'
                    color='DarkSurface'
                    >github.com/luanschwartz
                    </Text>

                    </Flex>
                </Flex>
                <Flex
                bg='SurfaceDim'
                borderRadius='1.2rem'
                border='1px solid'
                borderColor='SurfaceVariant'
                p='1.6rem'
                gap='0.8rem'
                alignItems='center'
                >
                    <Span bg='Success'
                     borderRadius='5rem'
                     w='1rem'
                     h='1rem'
                     ></Span>
                    <Text
                    fontSize='1.4rem !important'
                    lineHeight='2rem !important'
                    letterSpacing='0rem !important'
                    fontWeight='400'
                    color='DarkSurface'
                    >Resposta média em até 24 horas úteis
                    </Text>
                </Flex>
            </Flex>
            </Flex>
            <Form
              onSubmit={handleSubmit}
              p='3.2rem'
              borderRadius='1.2rem'
              bg='SurfaceContainerLow'
              border='1px solid'
              borderColor='SurfaceVariant'
              w='100%'
            >
              <Flex direction='column' gap='2rem' w='100%'>
                <Flex
                  display='grid'
                  gap='1.6rem'
                  w='100%'
                  style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}
                >
                  <Flex direction='column' gap='0.5rem' w='100%'>
                    <Label
                      fontSize='1.3rem !important'
                      lineHeight='1.8rem !important'
                      letterSpacing='0.02rem !important'
                      fontWeight='500'
                      color='InverseSurface'
                      htmlFor='contact-name'
                    >
                      Nome completo
                    </Label>
                    <input
                      id='contact-name'
                      name='name'
                      type='text'
                      required
                      placeholder='Seu nome ou empresa'
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        backgroundColor: customTheme.colors.SurfaceDim,
                        border: `1px solid ${customTheme.colors.SurfaceVariant}`,
                        borderRadius: '0.6rem',
                        padding: '1.2rem 1.6rem',
                        color: customTheme.colors.InverseSurface,
                        height: '4.6rem',
                      }}
                    />
                  </Flex>

                  <Flex direction='column' gap='0.5rem' w='100%'>
                    <Label
                      fontSize='1.3rem !important'
                      lineHeight='1.8rem !important'
                      letterSpacing='0.02rem !important'
                      fontWeight='500'
                      color='InverseSurface'
                      htmlFor='contact-email'
                    >
                      E-mail
                    </Label>
                    <input
                      id='contact-email'
                      name='email'
                      type='email'
                      required
                      placeholder='voce@empresa.com'
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        backgroundColor: customTheme.colors.SurfaceDim,
                        border: `1px solid ${customTheme.colors.SurfaceVariant}`,
                        borderRadius: '0.6rem',
                        padding: '1.2rem 1.6rem',
                        color: customTheme.colors.InverseSurface,
                        height: '4.6rem',
                      }}
                    />
                  </Flex>
                </Flex>

                <Select<FormValues>
                  className={styles.contactSelect}
                  fontSize='1.3rem !important'
                  lineHeight='1.8rem !important'
                  letterSpacing='0.02rem !important'
                  fontWeight='500'
                  color='InverseSurface'
                  name='select'
                  label='Assunto'
                  placeholder='Selecione um assunto'
                  options={options}
                  control={control}
                  w='100%'
                  required
                  reactSelectProps={{ classNamePrefix: 'contact-select' }}
                />

                <Flex direction='column' gap='0.5rem' w='100%'>
                  <Label
                    fontSize='1.3rem !important'
                    lineHeight='1.8rem !important'
                    letterSpacing='0.02rem !important'
                    fontWeight='500'
                    color='InverseSurface'
                    htmlFor='contact-message'
                  >
                    Mensagem
                  </Label>
                  <textarea
                    id='contact-message'
                    name='message'
                    rows={6}
                    required
                    placeholder='Conte um pouco sobre o projeto, objetivos ou vaga...'
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      minHeight: '16rem',
                      resize: 'vertical',
                      backgroundColor: customTheme.colors.SurfaceDim,
                      border: `1px solid ${customTheme.colors.SurfaceVariant}`,
                      borderRadius: '0.6rem',
                      padding: '1.2rem 1.6rem',
                      color: customTheme.colors.InverseSurface,
                      font: 'inherit',
                    }}
                  />
                </Flex>

                <Flex 
                alignItems='end'
                justifyContent='end'>
                    <Button
                    className={styles.sendButton}
                    type='submit'
                    bg='PrimaryContainer'
                    color='InverseSurface'
                    borderRadius='5rem'
                    p='1.2rem 2.4rem !important'
                    fontSize='1.5rem !important'
                    lineHeight='2rem !important'
                    letterSpacing='0.01rem !important'
                    fontWeight='600 !important'
                    alignSelf='flex-start'
                    cursor='pointer'
                    gap='1rem'
                    >
                    Enviar mensagem
                    <FiSend className={styles.sendIcon} aria-hidden='true' />
                    </Button>
                </Flex>
              </Flex>
            </Form>
        </Flex>

        </>
    )
}
