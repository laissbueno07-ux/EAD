// Formato das aulas: [titulo, introdução, "en=pt;en=pt", "frase=tradução;frase=tradução"]
// Formato das questões (uma por linha): pergunta|resposta certa|errada|errada
module.exports = [
['Nível 1 – Hello!', 'Cumprimentos e apresentações', [
 ['Greetings (Cumprimentos)', 'Use estas palavras para cumprimentar as pessoas durante o dia.', 'hello=olá;hi=oi;good morning=bom dia;good afternoon=boa tarde;good night=boa noite;goodbye=tchau;please=por favor;thank you=obrigado(a)', 'Hello, teacher!=Olá, professor!;Thank you, Ana.=Obrigado, Ana.;Good night, mom.=Boa noite, mãe.'],
 ['Introducing yourself (Apresentando-se)', 'Para se apresentar, diga seu nome, sua idade e de onde você é.', 'my name is=meu nome é;I am=eu sou;years old=anos de idade;from=de (origem);Brazil=Brasil;nice to meet you=prazer em conhecer;how are you?=como vai você?;I am fine=eu estou bem', 'My name is Leo.=Meu nome é Leo.;I am 10 years old.=Eu tenho 10 anos.;I am from Brazil.=Eu sou do Brasil.']
], `Bom dia em inglês é:|Good morning|Good night|Goodbye
Hello significa:|Olá|Tchau|Obrigado
Thank you significa:|Obrigado|Por favor|Tchau
Complete: My ___ is Leo.|name|am|old
Complete: I ___ 10 years old.|am|is|are
Good night significa:|Boa noite|Bom dia|Boa tarde
Como se pergunta "como vai você?"|How are you?|Who are you?|Where are you?
Nice to meet you significa:|Prazer em conhecer|Até logo|De nada
Boa tarde em inglês é:|Good afternoon|Good morning|Good night
I am from Brazil significa:|Eu sou do Brasil|Eu gosto do Brasil|Eu vou ao Brasil`],
['Nível 2 – Colors and Numbers', 'Cores e números de 1 a 12', [
 ['Colors (Cores)', 'As cores estão em todo lugar! Aprenda a nomear o que você vê.', 'red=vermelho;blue=azul;green=verde;yellow=amarelo;black=preto;white=branco;pink=rosa;purple=roxo;orange=laranja', 'The sky is blue.=O céu é azul.;The banana is yellow.=A banana é amarela.;I like pink.=Eu gosto de rosa.'],
 ['Numbers (Números)', 'Vamos contar de um a doze.', 'one=um;two=dois;three=três;four=quatro;five=cinco;six=seis;seven=sete;eight=oito;nine=nove;ten=dez;eleven=onze;twelve=doze', 'I have two books.=Eu tenho dois livros.;She is nine years old.=Ela tem nove anos.;Count: one, two, three!=Conte: um, dois, três!']
], `Blue significa:|Azul|Verde|Vermelho
Amarelo em inglês é:|Yellow|Pink|Black
Green significa:|Verde|Preto|Branco
Três em inglês é:|Three|Four|Five
Seven é o número:|7|6|9
Ten significa:|10|2|8
Black significa:|Preto|Branco|Roxo
Twelve significa:|12|2|11
Qual destes é uma cor?|Purple|Eight|Hello
Eight é o número:|8|5|3`],
['Nível 3 – My Family', 'Família e pronomes possessivos', [
 ['Family members (Membros da família)', 'Conheça as palavras para falar das pessoas da sua família.', 'mother=mãe;father=pai;brother=irmão;sister=irmã;grandmother=avó;grandfather=avô;uncle=tio;aunt=tia;cousin=primo(a)', 'This is my mother.=Esta é minha mãe.;He is my uncle.=Ele é meu tio.;She is my sister.=Ela é minha irmã.'],
 ['My, your, his, her', 'Estas palavras mostram a quem algo pertence.', 'my=meu/minha;your=seu/sua (de você);his=dele;her=dela;our=nosso(a);family=família;baby=bebê;friend=amigo(a)', 'This is my family.=Esta é a minha família.;Her mother is a teacher.=A mãe dela é professora.;His friend is nice.=O amigo dele é legal.']
], `Mother significa:|Mãe|Pai|Tia
Avô em inglês é:|Grandfather|Grandmother|Brother
Sister significa:|Irmã|Irmão|Prima
Complete: This is ___ father.|my|me|I
Aunt significa:|Tia|Tio|Avó
Brother significa:|Irmão|Pai|Primo
Family significa:|Família|Amigo|Bebê
Her mother significa:|A mãe dela|A mãe dele|Minha mãe
Friend significa:|Amigo|Primo|Irmão
Complete: She is my ___ (tia).|aunt|uncle|father`],
['Nível 4 – Animals', 'Animais domésticos e selvagens', [
 ['Pets and farm animals', 'Animais que vivem em casa e na fazenda.', 'dog=cachorro;cat=gato;bird=pássaro;fish=peixe;horse=cavalo;cow=vaca;pig=porco;rabbit=coelho', 'I have a dog.=Eu tenho um cachorro.;The cat is small.=O gato é pequeno.;The cow is big.=A vaca é grande.'],
 ['Wild animals', 'Animais que vivem na natureza e no zoológico.', 'lion=leão;monkey=macaco;elephant=elefante;tiger=tigre;snake=cobra;bear=urso;duck=pato;big=grande;small=pequeno', 'The lion is big.=O leão é grande.;The frog is small.=O sapo é pequeno.;I like monkeys.=Eu gosto de macacos.']
], `Dog significa:|Cachorro|Gato|Cavalo
Gato em inglês é:|Cat|Cow|Pig
Lion significa:|Leão|Tigre|Urso
Elephant significa:|Elefante|Macaco|Cobra
Fish significa:|Peixe|Pássaro|Pato
Complete: I have a ___ (coelho).|rabbit|snake|lion
Big significa:|Grande|Pequeno|Bonito
Small significa:|Pequeno|Grande|Rápido
Monkey significa:|Macaco|Pato|Cavalo
The cow is big significa:|A vaca é grande|A vaca é pequena|O porco é grande`],
['Nível 5 – Verb To Be', 'O verbo to be (ser/estar)', [
 ['To be: afirmativa', 'O verbo to be muda conforme a pessoa. Decore cada forma!', 'I am=eu sou/estou;you are=você é/está;he is=ele é/está;she is=ela é/está;it is=isso é/está;we are=nós somos/estamos;they are=eles são/estão', 'I am a student.=Eu sou aluno.;She is happy.=Ela está feliz.;They are friends.=Eles são amigos.'],
 ['To be: negativa e pergunta', 'Para negar, use not. Para perguntar, coloque o verbo antes da pessoa.', 'I am not=eu não sou;he is not=ele não é;they are not=eles não são;am I?=eu sou?;is she?=ela é?;are you?=você é?;yes, I am=sim, eu sou;no, I am not=não, eu não sou', 'He is not tall.=Ele não é alto.;Are you a student?=Você é aluno?;Yes, I am.=Sim, eu sou.']
], `Complete: I ___ a student.|am|is|are
Complete: She ___ happy.|is|am|are
Complete: They ___ friends.|are|is|am
Complete: We ___ in class.|are|is|am
Complete: He ___ my brother.|is|are|am
Complete: It ___ a dog.|is|are|am
Eu não sou em inglês é:|I am not|I is not|I are not
Complete: ___ you a student?|Are|Is|Am
She is not significa:|Ela não é|Ela é|Eu não sou
Complete: Yes, I ___.|am|is|are`],
['Nível 6 – At School', 'Material escolar e sala de aula', [
 ['School supplies (Material escolar)', 'Coisas que você leva na mochila todos os dias.', 'book=livro;pencil=lápis;pen=caneta;notebook=caderno;backpack=mochila;eraser=borracha;ruler=régua;desk=carteira', 'I have a pencil.=Eu tenho um lápis.;The book is on the desk.=O livro está na carteira.;My backpack is blue.=Minha mochila é azul.'],
 ['In the classroom (Na sala de aula)', 'Palavras e comandos usados pelo professor.', 'teacher=professor(a);student=aluno(a);classroom=sala de aula;board=lousa;chair=cadeira;door=porta;open=abrir;close=fechar', 'Open the book.=Abra o livro.;Close the door.=Feche a porta.;Sit on the chair.=Sente na cadeira.']
], `Book significa:|Livro|Caderno|Lápis
Caneta em inglês é:|Pen|Pencil|Ruler
Teacher significa:|Professor|Aluno|Escola
Student significa:|Aluno|Professor|Lousa
Backpack significa:|Mochila|Borracha|Régua
Door significa:|Porta|Cadeira|Livro
Complete: I have a ___ in my backpack (caderno).|notebook|teacher|door
Classroom significa:|Sala de aula|Mochila|Lousa
Close the door significa:|Feche a porta|Abra a porta|Sente-se
Chair significa:|Cadeira|Porta|Livro`],
['Nível 7 – Food and Drinks', 'Comidas, bebidas e refeições', [
 ['Food and drinks', 'Aprenda o nome dos alimentos e bebidas do dia a dia.', 'apple=maçã;banana=banana;bread=pão;milk=leite;water=água;rice=arroz;egg=ovo;cheese=queijo', 'I drink milk.=Eu bebo leite.;I eat an apple.=Eu como uma maçã.;I like cheese.=Eu gosto de queijo.'],
 ['Meals (Refeições)', 'Em inglês, cada refeição do dia tem um nome.', 'breakfast=café da manhã;lunch=almoço;dinner=jantar;juice=suco;chicken=frango;salad=salada;cake=bolo;hungry=com fome', 'I eat bread for breakfast.=Eu como pão no café da manhã.;We have lunch at noon.=Nós almoçamos ao meio-dia.;I am hungry.=Eu estou com fome.']
], `Milk significa:|Leite|Água|Suco
Maçã em inglês é:|Apple|Banana|Bread
Bread significa:|Pão|Queijo|Bolo
Water significa:|Água|Leite|Arroz
Lunch significa:|Almoço|Jantar|Café da manhã
Complete: I drink ___ (suco).|juice|bread|rice
Chicken significa:|Frango|Ovo|Peixe
Hungry significa:|Com fome|Com sono|Feliz
Jantar em inglês é:|Dinner|Lunch|Breakfast
I eat rice significa:|Eu como arroz|Eu bebo arroz|Eu gosto de leite`],
['Nível 8 – Body and Clothes', 'Partes do corpo e roupas', [
 ['My body (Meu corpo)', 'Aprenda as partes do corpo para falar de você.', 'head=cabeça;eye=olho;nose=nariz;mouth=boca;hand=mão;foot=pé;arm=braço;leg=perna', 'I have two eyes.=Eu tenho dois olhos.;Wash your hands.=Lave as mãos.;My head is big.=Minha cabeça é grande.'],
 ['Clothes (Roupas)', 'Fale sobre o que você veste.', 'shirt=camisa;pants=calça;shoes=sapatos;hat=chapéu;dress=vestido;socks=meias;jacket=casaco;hot=quente;cold=frio', 'She wears a dress.=Ela usa um vestido.;My shoes are blue.=Meus sapatos são azuis.;I wear a jacket when it is cold.=Eu uso casaco quando está frio.']
], `Eye significa:|Olho|Orelha|Boca
Nariz em inglês é:|Nose|Mouth|Hand
Hand significa:|Mão|Pé|Braço
Foot significa:|Pé|Perna|Cabeça
Shoes significa:|Sapatos|Meias|Chapéu
Hat significa:|Chapéu|Camisa|Calça
Dress significa:|Vestido|Casaco|Camisa
Complete: I have two ___ (olhos).|eyes|eye|nose
She wears a dress significa:|Ela usa um vestido|Ela compra um vestido|Ela é um vestido
Hot significa:|Quente|Frio|Grande`],
['Nível 9 – Daily Routine', 'Rotina diária e dias da semana', [
 ['My day (Meu dia)', 'Ações que fazemos todos os dias.', 'wake up=acordar;brush my teeth=escovar os dentes;eat breakfast=tomar café;go to school=ir à escola;study=estudar;play=brincar;take a shower=tomar banho;sleep=dormir', 'I wake up at 6.=Eu acordo às 6.;I go to school.=Eu vou à escola.;I sleep at 9.=Eu durmo às 9.'],
 ['Days of the week (Dias da semana)', 'Os dias da semana em inglês começam com letra maiúscula.', 'Monday=segunda-feira;Tuesday=terça-feira;Wednesday=quarta-feira;Thursday=quinta-feira;Friday=sexta-feira;Saturday=sábado;Sunday=domingo;today=hoje', 'Today is Monday.=Hoje é segunda-feira.;I play on Saturday.=Eu brinco no sábado.;Sunday is my favorite day.=Domingo é meu dia favorito.']
], `Wake up significa:|Acordar|Dormir|Estudar
Dormir em inglês é:|Sleep|Study|Play
Monday significa:|Segunda-feira|Sexta-feira|Domingo
Friday significa:|Sexta-feira|Sábado|Quinta-feira
Sábado em inglês é:|Saturday|Sunday|Tuesday
I go to school significa:|Eu vou à escola|Eu estudo em casa|Eu durmo na escola
Complete: I ___ my teeth.|brush|eat|go
Play significa:|Brincar|Acordar|Tomar banho
Today significa:|Hoje|Amanhã|Ontem
Domingo em inglês é:|Sunday|Saturday|Monday`],
['Nível 10 – Likes and Abilities', 'Gostos e o verbo can', [
 ['I like... (Eu gosto de...)', 'Use like para falar do que você gosta e do que não gosta.', 'I like=eu gosto de;I do not like=eu não gosto de;do you like...?=você gosta de...?;yes, I do=sim, eu gosto;no, I do not=não, eu não gosto;love=amar;favorite=favorito;music=música', 'I like pizza.=Eu gosto de pizza.;I do not like milk.=Eu não gosto de leite.;Do you like music?=Você gosta de música?'],
 ['I can... (Eu sei/posso...)', 'Use can para falar do que você sabe ou consegue fazer.', 'can=saber/poder;swim=nadar;run=correr;jump=pular;sing=cantar;dance=dançar;read=ler;draw=desenhar', 'I can swim.=Eu sei nadar.;Can you dance?=Você sabe dançar?;Yes, I can.=Sim, eu sei.']
], `I like pizza significa:|Eu gosto de pizza|Eu como pizza|Eu não gosto de pizza
I do not like milk significa:|Eu não gosto de leite|Eu gosto de leite|Eu bebo leite
Do you like music? Resposta positiva:|Yes, I do.|Yes, I am.|No, I can.
Favorite significa:|Favorito|Famoso|Feliz
Complete: I ___ swim.|can|am|like
Sing significa:|Cantar|Dançar|Correr
Dance significa:|Dançar|Pular|Ler
Can you read? significa:|Você sabe ler?|Você gosta de ler?|Você é leitor?
Eu gosto de bolo em inglês é:|I like cake.|I am cake.|I can cake.
Jump significa:|Pular|Correr|Desenhar`]
];
