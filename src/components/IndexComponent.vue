<template>
  <div>
    <!-- 1. Selector pegajoso anclado debajo de las pestañas -->
    <q-page-sticky position="top" expand :offset="[0, 35]" style="z-index: 9;">
      <div class="full-width row q-pl-lg q-pr-md q-py-sm flex-center font-color" style="background-color: #030000;">
        <q-select
          dense
          dark
          borderless
          v-model="selectedDate"
          :options="availableDates"
          label="Fecha de la tasa"
          class="col-12 col-md-6"
          emit-value
          map-options
          behavior="menu"
          @update:model-value="onDateChange"
        >
          <template v-slot:prepend>
            <q-icon name="event" />
          </template>
        </q-select>
      </div>
    </q-page-sticky>

    <!-- 2. Contenedor de las tarjetas con padding-top para que no queden ocultas bajo el selector -->
    <div style="padding-top: 20px;">

      <!-- TARJETA OFICIAL BCV -->
      <q-expansion-item @click="returnToZeroBcv()">
        <template v-slot:header>
          <q-item-section avatar class="q-pr-sm">
            <q-avatar style="font-size: 75px;">
              <img src="/BcvDolarPNG.png">
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <h6 style="text-shadow: 1px 1px 4px black; line-height: 1.3;">
              Oficial ($): {{ OfficialValue }}

              <div class="row items-center" style="line-height: 1; margin-top: -2px; margin-bottom: 2px;">
                <q-icon :color="colorBcv" :name="symbolBcv" size="xs" />
                <span :class="`text-${colorBcv}`" class="text-caption text-weight-bold q-ml-xs">{{ percentBcv }}</span>
              </div>

              <div class="text-caption" style="line-height: 1.2;">{{ BcvFormatDate }}</div>
            </h6>
          </q-item-section>
        </template>

        <q-card class="transparent">
          <q-card-section>
            <q-input
              class="col q-pb-md transparent-input"
              dark
              v-model.trim="USDamountBCV"
              dense="dense"
              hint="Inserte valor $ (USD)"
              type="number"
              pattern="[0-9]*\.?[0-9]*"
              inputmode="decimal"
              @focus="BCVamountUSD = null"
            >
              <template v-slot:append>
                <div style="font-size:large; padding-right: 10px;"> $ </div>
              </template>
              <template v-slot:prepend>
                {{ computedBCVtoUSD }}
              </template>
              <template v-slot:after>
                <q-btn
                  flat
                  color="white"
                  icon="mdi-content-copy"
                  class="copy-btn-square q-ml-sm"
                  @click.stop="copyValue(USDamountBCV || computedBCVtoUSD)"
                />
              </template>
            </q-input>
            <q-input
              class="col transparent-input"
              dark
              dense="dense"
              hint="Calculo (Bs.)"
              type="number"
              pattern="[0-9]*\.?[0-9]*"
              inputmode="decimal"
              v-model.trim="BCVamountUSD"
              @focus="USDamountBCV = null"
            >
              <template v-slot:append>
                <div style="font-size:large; padding-right: 10px;"> Bs. </div>
              </template>
              <template v-slot:prepend>
                {{ computedUSDtoBCV }}
              </template>
              <template v-slot:after>
                <q-btn
                  flat
                  color="white"
                  icon="mdi-content-copy"
                  class="copy-btn-square q-ml-sm"
                  @click.stop="copyValue(BCVamountUSD || computedUSDtoBCV)"
                />
              </template>
            </q-input>
          </q-card-section>
        </q-card>
      </q-expansion-item>

      <!-- TARJETA PARALELO USDT -->
      <q-expansion-item @click="returnToZeroParallel()">
        <template v-slot:header>
          <q-item-section avatar class="q-pr-sm">
            <q-avatar style="font-size: 75px;">
              <img src="/USDT_Logo.png">
            </q-avatar>
          </q-item-section>
          <q-item-section>
            <h6 style="text-shadow: 1px 1px 4px black; line-height: 1.3;">
              USDT ($): {{ ParallelValue }}

              <div class="row items-center" style="line-height: 1; margin-top: -2px; margin-bottom: 2px;">
                <q-icon :color="colorParallel" :name="symbolParallel" size="xs" />
                <span :class="`text-${colorParallel}`" class="text-caption text-weight-bold q-ml-xs">{{ percentParallel }}</span>
              </div>

              <div class="text-caption" style="line-height: 1.2;">{{ ParallelFormatDate }}</div>
            </h6>
          </q-item-section>
        </template>

        <q-card class="transparent">
          <q-card-section>
            <q-input
              class="col q-pb-md transparent-input"
              dark
              v-model.trim="USDamountParallel"
              dense="dense"
              hint="Inserte valor $ (USD)"
              type="number"
              pattern="[0-9]*\.?[0-9]*"
              inputmode="decimal"
              @focus="ParallelamountUSD = null"
            >
              <template v-slot:append>
                <div style="font-size:large; padding-right: 10px;"> $ </div>
              </template>
              <template v-slot:prepend>
                {{ computedParalleltoUSD }}
              </template>
              <template v-slot:after>
                <q-btn
                  flat
                  color="white"
                  icon="mdi-content-copy"
                  class="copy-btn-square q-ml-sm"
                  @click.stop="copyValue(USDamountParallel || computedParalleltoUSD)"
                />
              </template>
            </q-input>
            <q-input
              class="col transparent-input"
              dark
              dense="dense"
              hint="Calculo (Bs.)"
              type="number"
              pattern="[0-9]*\.?[0-9]*"
              inputmode="decimal"
              v-model.trim="ParallelamountUSD"
              @focus="USDamountParallel = null"
            >
              <template v-slot:append>
                <div style="font-size:large; padding-right: 10px;"> Bs. </div>
              </template>
              <template v-slot:prepend>
                {{ computedUSDtoParallel }}
              </template>
              <template v-slot:after>
                <q-btn
                  flat
                  color="white"
                  icon="mdi-content-copy"
                  class="copy-btn-square q-ml-sm"
                  @click.stop="copyValue(ParallelamountUSD || computedUSDtoParallel)"
                />
              </template>
            </q-input>
          </q-card-section>
        </q-card>
      </q-expansion-item>

      <!-- TARJETA PROMEDIO -->
      <q-expansion-item @click="returnToZeroPromedio()">
        <template v-slot:header>
          <q-item-section avatar class="q-pr-sm">
            <q-avatar style="font-size: 75px;">
              <img src="/promedio.png">
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <h6 style="text-shadow: 1px 1px 4px black; line-height: 1.3;" class="text-no-wrap">
              Promedio ($): {{ promedioValue }}

              <div class="row items-center" style="line-height: 1; margin-top: -2px; margin-bottom: 2px;">
                <q-icon :color="colorPromedio" :name="symbolPromedio" size="xs" />
                <span :class="`text-${colorPromedio}`" class="text-caption text-weight-bold q-ml-xs">{{ percentPromedio }}</span>
              </div>

              <div class="text-caption" style="line-height: 1.2;">{{ ParallelFormatDate }}</div>
            </h6>
          </q-item-section>
        </template>

        <q-card class="transparent">
          <q-card-section>
            <q-input
              class="col q-pb-md transparent-input"
              dark
              v-model.trim="USDamountPromedio"
              dense="dense"
              hint="Inserte valor $ (USD)"
              type="number"
              pattern="[0-9]*\.?[0-9]*"
              inputmode="decimal"
              @focus="PromedioamountUSD = null"
            >
              <template v-slot:append>
                <div style="font-size:large; padding-right: 10px;"> $ </div>
              </template>
              <template v-slot:prepend>
                {{ computedPromediotoUSD }}
              </template>
              <template v-slot:after>
                <q-btn
                  flat
                  color="white"
                  icon="mdi-content-copy"
                  class="copy-btn-square q-ml-sm"
                  @click.stop="copyValue(USDamountPromedio || computedPromediotoUSD)"
                />
              </template>
            </q-input>
            <q-input
              class="col transparent-input"
              dark
              dense="dense"
              hint="Calculo (Bs.)"
              type="number"
              pattern="[0-9]*\.?[0-9]*"
              inputmode="decimal"
              v-model.trim="PromedioamountUSD"
              @focus="USDamountPromedio = null"
            >
              <template v-slot:append>
                <div style="font-size:large; padding-right: 10px;"> Bs. </div>
              </template>
              <template v-slot:prepend>
                {{ computedUSDtoPromedio }}
              </template>
              <template v-slot:after>
                <q-btn
                  flat
                  color="white"
                  icon="mdi-content-copy"
                  class="copy-btn-square q-ml-sm"
                  @click.stop="copyValue(PromedioamountUSD || computedUSDtoPromedio)"
                />
              </template>
            </q-input>
          </q-card-section>
        </q-card>
      </q-expansion-item>

    </div>
  </div>
</template>

<script>
import { computed, defineComponent, ref, onMounted } from 'vue';
import { useQuasar, copyToClipboard } from "quasar";
import axios from 'axios';
import langEs from 'quasar/lang/es';

export default defineComponent({
  name: 'IndexComponent',
  setup() {
    const $q = useQuasar();
    $q.lang.set(langEs);

    const parallelHistory = ref([]);
    const bcvHistory = ref([]);
    const availableDates = ref([]);
    const selectedDate = ref(null);

    const consultHourBcv = ref('');
    const bcvVigenciaDate = ref('');
    const consultHourParallel = ref('');
    const OfficialValue = ref();
    const ParallelValue = ref();
    const promedioValue = ref();

    const colorBcv = ref('grey-5');
    const symbolBcv = ref('mdi-equal');
    const percentBcv = ref('0.00%');

    const colorParallel = ref('grey-5');
    const symbolParallel = ref('mdi-equal');
    const percentParallel = ref('0.00%');

    const colorPromedio = ref('grey-5');
    const symbolPromedio = ref('mdi-equal');
    const percentPromedio = ref('0.00%');

    const USDamountBCV = ref();
    const BCVamountUSD = ref();
    const USDamountParallel = ref();
    const ParallelamountUSD = ref();
    const USDamountPromedio = ref();
    const PromedioamountUSD = ref();

    const ParallelFormatDate = computed(() => {
      if (!consultHourParallel.value) return 'Fecha no disponible';
      const fecha = new Date(consultHourParallel.value);
      return new Intl.DateTimeFormat('es-VE', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: true
      }).format(fecha);
    });

    // Muestra la fecha de vigencia real (Fecha_capturada) + la hora de consulta
    const BcvFormatDate = computed(() => {
      if (!consultHourBcv.value && !bcvVigenciaDate.value) return 'Fecha no disponible';

      let fechaTexto = '';
      if (bcvVigenciaDate.value && bcvVigenciaDate.value.includes('-')) {
        const [year, month, day] = bcvVigenciaDate.value.split('-');
        fechaTexto = `${day}/${month}/${year}`;
      }

      if (consultHourBcv.value) {
        const fecha = new Date(consultHourBcv.value);
        const horaTexto = new Intl.DateTimeFormat('es-VE', {
          hour: '2-digit', minute: '2-digit', hour12: true
        }).format(fecha);

        if (fechaTexto) {
          return `${fechaTexto}, ${horaTexto}`;
        }
        return new Intl.DateTimeFormat('es-VE', {
          day: '2-digit', month: '2-digit', year: 'numeric',
          hour: '2-digit', minute: '2-digit', hour12: true
        }).format(fecha);
      }

      return fechaTexto;
    });

    const computedUSDtoBCV = computed(() => {
      if (USDamountBCV.value > 0) {
        return (OfficialValue.value * USDamountBCV.value).toFixed(2);
      }
      return null;
    });

    const computedBCVtoUSD = computed(() => {
      if (BCVamountUSD.value > 0) {
        return (BCVamountUSD.value / OfficialValue.value).toFixed(2);
      }
      return null;
    });

    const computedUSDtoParallel = computed(() => {
      if (USDamountParallel.value > 0) {
        return (ParallelValue.value * USDamountParallel.value).toFixed(2);
      }
      return null;
    });

    const computedParalleltoUSD = computed(() => {
      if (ParallelamountUSD.value > 0) {
        return (ParallelamountUSD.value / ParallelValue.value).toFixed(2);
      }
      return null;
    });

    const computedUSDtoPromedio = computed(() => {
      if (USDamountPromedio.value > 0) {
        return (promedioValue.value * USDamountPromedio.value).toFixed(2);
      }
      return null;
    });

    const computedPromediotoUSD = computed(() => {
      if (PromedioamountUSD.value > 0) {
        return (PromedioamountUSD.value / promedioValue.value).toFixed(2);
      }
      return null;
    });

    function returnToZeroBcv() {
      USDamountBCV.value = null;
      BCVamountUSD.value = null;
    }

    function returnToZeroParallel() {
      USDamountParallel.value = null;
      ParallelamountUSD.value = null;
    }

    function returnToZeroPromedio() {
      USDamountPromedio.value = null;
      PromedioamountUSD.value = null;
    }

    function copyValue(val) {
      if (!val) {
        $q.notify({
          message: 'No hay ningún monto para copiar',
          position: 'center',
          timeout: 1200,
          textColor: 'black',
          icon: 'mdi-alert-circle-outline',
          iconColor: 'black',
          style: 'background-color: #F3BA2F !important; color: #000000 !important; font-weight: 600; border-radius: 8px;'
        });
        return;
      }

      copyToClipboard(String(val))
        .then(() => {
          $q.notify({
            message: `Monto copiado: ${val}`,
            position: 'center',
            timeout: 1200,
            textColor: 'black',
            icon: 'mdi-check-circle',
            iconColor: 'black',
            style: 'background-color: #F3BA2F !important; color: #000000 !important; font-weight: 600; border-radius: 8px;'
          });
        })
        .catch(() => {
          $q.notify({
            message: 'Error al copiar al portapapeles',
            color: 'negative',
            position: 'center',
            timeout: 1200
          });
        });
    }

    // Calcula el semáforo (Rojo si sube, Verde si baja, Gris si queda igual) y el porcentaje
    function calcularVariacion(actual, anterior) {
      const valActual = parseFloat(actual);
      const valAnterior = parseFloat(anterior);

      if (isNaN(valActual) || isNaN(valAnterior) || valAnterior === 0) {
        return { color: 'grey-5', symbol: 'mdi-equal', percent: '0.00%' };
      }

      const diff = valActual - valAnterior;
      const pct = ((diff / valAnterior) * 100).toFixed(2);

      if (diff > 0.0001) {
        return { color: 'red', symbol: 'mdi-arrow-up-bold', percent: `+${pct}%` };
      } else if (diff < -0.0001) {
        return { color: 'green', symbol: 'mdi-arrow-down-bold', percent: `${pct}%` };
      }
      return { color: 'grey-5', symbol: 'mdi-equal', percent: '0.00%' };
    }

    // Obtiene la fecha YYYY-MM-DD real en la zona horaria de Venezuela
    function getVenezuelaDateStr(utcDateStr) {
      if (!utcDateStr) return '';
      const date = new Date(utcDateStr);
      const formatter = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Caracas',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
      return formatter.format(date);
    }

    // Prioriza Fecha_capturada (fecha valor oficial BCV); si es NULL, usa fecha_consulta
    function getBcvDateStr(item) {
      if (!item) return '';
      if (item.Fecha_capturada && /^\d{4}-\d{2}-\d{2}/.test(item.Fecha_capturada)) {
        return item.Fecha_capturada.slice(0, 10);
      }
      return getVenezuelaDateStr(item.fecha_consulta);
    }

    // Devuelve el día calendario inmediatamente anterior (YYYY-MM-DD) sin desfases de zona horaria
    function getPreviousDateStr(dateStr) {
      const [y, m, d] = dateStr.split('-').map(Number);
      const date = new Date(Date.UTC(y, m - 1, d));
      date.setUTCDate(date.getUTCDate() - 1);
      return date.toISOString().slice(0, 10);
    }

    // Genera todos los días calendario continuos entre minDateStr y maxDateStr (orden descendente)
    function generateContinuousDates(minDateStr, maxDateStr) {
      const fechas = [];
      const [minY, minM, minD] = minDateStr.split('-').map(Number);
      const [maxY, maxM, maxD] = maxDateStr.split('-').map(Number);

      const current = new Date(Date.UTC(maxY, maxM - 1, maxD));
      const limit = new Date(Date.UTC(minY, minM - 1, minD));

      while (current >= limit) {
        fechas.push(current.toISOString().slice(0, 10));
        current.setUTCDate(current.getUTCDate() - 1);
      }

      return fechas;
    }

    // Última tasa BCV vigente para cualquier fecha (fines de semana y lunes bancarios heredan la anterior)
    function getBcvVigente(targetDateStr) {
      return bcvHistory.value.find(item => getBcvDateStr(item) <= targetDateStr) || null;
    }

    // Última tasa Binance vigente para cualquier fecha
    function getBinanceVigente(targetDateStr) {
      return parallelHistory.value.find(item => getVenezuelaDateStr(item.fecha_consulta) <= targetDateStr) || null;
    }

    // Actualiza los valores de pantalla según la fecha elegida en el selector
    function updateValuesForDate(dateStr) {
      if (!dateStr) return;

      const prevDateStr = getPreviousDateStr(dateStr);

      // 1. Binance (USDT)
      const binanceRecord = getBinanceVigente(dateStr);
      const prevBinanceVigente = getBinanceVigente(prevDateStr);

      if (binanceRecord) {
        const binanceDate = getVenezuelaDateStr(binanceRecord.fecha_consulta);
        consultHourParallel.value = binanceRecord.fecha_consulta;
        ParallelValue.value = Number(binanceRecord.usdt_ves).toFixed(2);

        // Si no hubo actualización de Binance ese día exacto, se hereda => 0.00% (=)
        const varParallel = binanceDate === dateStr
          ? calcularVariacion(binanceRecord.usdt_ves, prevBinanceVigente?.usdt_ves)
          : { color: 'grey-5', symbol: 'mdi-equal', percent: '0.00%' };

        colorParallel.value = varParallel.color;
        symbolParallel.value = varParallel.symbol;
        percentParallel.value = varParallel.percent;
      } else {
        consultHourParallel.value = '';
        ParallelValue.value = null;
        colorParallel.value = 'grey-5';
        symbolParallel.value = 'mdi-equal';
        percentParallel.value = '0.00%';
      }

      // 2. Oficial BCV
      const bcvRecord = getBcvVigente(dateStr);
      const prevBcvVigente = getBcvVigente(prevDateStr);

      if (bcvRecord) {
        const bcvDate = getBcvDateStr(bcvRecord);
        consultHourBcv.value = bcvRecord.fecha_consulta;
        bcvVigenciaDate.value = dateStr;
        OfficialValue.value = Number(bcvRecord.usd).toFixed(2);

        // Si el BCV no actualizó ese día (fin de semana o feriado bancario), hereda la anterior => 0.00% (=)
        const varBcv = bcvDate === dateStr
          ? calcularVariacion(bcvRecord.usd, prevBcvVigente?.usd)
          : { color: 'grey-5', symbol: 'mdi-equal', percent: '0.00%' };

        colorBcv.value = varBcv.color;
        symbolBcv.value = varBcv.symbol;
        percentBcv.value = varBcv.percent;
      } else {
        consultHourBcv.value = '';
        bcvVigenciaDate.value = '';
        OfficialValue.value = null;
        colorBcv.value = 'grey-5';
        symbolBcv.value = 'mdi-equal';
        percentBcv.value = '0.00%';
      }

      // 3. Promedio (calculado con los valores reales del día actual vs el día calendario anterior)
      if (bcvRecord && binanceRecord) {
        const promActual = (parseFloat(bcvRecord.usd) + parseFloat(binanceRecord.usdt_ves)) / 2;
        promedioValue.value = promActual.toFixed(2);

        const promAnterior = (prevBcvVigente && prevBinanceVigente)
          ? (parseFloat(prevBcvVigente.usd) + parseFloat(prevBinanceVigente.usdt_ves)) / 2
          : null;

        const varProm = calcularVariacion(promActual, promAnterior);
        colorPromedio.value = varProm.color;
        symbolPromedio.value = varProm.symbol;
        percentPromedio.value = varProm.percent;
      } else {
        promedioValue.value = null;
        colorPromedio.value = 'grey-5';
        symbolPromedio.value = 'mdi-equal';
        percentPromedio.value = '0.00%';
      }
    }

    async function loadHistory() {
      $q.loading.show();
      try {
        const resBcv = await axios.get(import.meta.env.VITE_SUPABASE_URL + '/rest/v1/rpc/obtener_tasas_bcv', {
          headers: {
            'apikey': import.meta.env.VITE_SUPABASE_KEY,
            'Authorization': 'Bearer ' + import.meta.env.VITE_SUPABASE_KEY
          }
        });

        const resBinance = await axios.get(import.meta.env.VITE_SUPABASE_URL + '/rest/v1/rpc/obtener_ultimas_tasas_por_dia_binance', {
          headers: {
            'apikey': import.meta.env.VITE_SUPABASE_KEY,
            'Authorization': 'Bearer ' + import.meta.env.VITE_SUPABASE_KEY
          }
        });

        if (resBcv.status === 200 && resBinance.status === 200) {
          const rawBcv = Array.isArray(resBcv.data) ? resBcv.data : (resBcv.data?.data || []);
          const rawBinance = Array.isArray(resBinance.data) ? resBinance.data : (resBinance.data?.data || []);

          // Ordenamiento estricto descendente para garantizar que .find(<= fecha) siempre tome la vigente más reciente
          bcvHistory.value = [...rawBcv].sort((a, b) => {
            const cmpDate = getBcvDateStr(b).localeCompare(getBcvDateStr(a));
            if (cmpDate !== 0) return cmpDate;
            return new Date(b.fecha_consulta) - new Date(a.fecha_consulta);
          });

          parallelHistory.value = [...rawBinance].sort((a, b) => {
            return new Date(b.fecha_consulta) - new Date(a.fecha_consulta);
          });

          const datesSet = new Set();
          const binanceDates = [];

          parallelHistory.value.forEach(item => {
            if (item && item.fecha_consulta) {
              const localDate = getVenezuelaDateStr(item.fecha_consulta);
              if (localDate) {
                datesSet.add(localDate);
                binanceDates.push(localDate);
              }
            }
          });

          bcvHistory.value.forEach(item => {
            const bcvDate = getBcvDateStr(item);
            if (bcvDate) {
              datesSet.add(bcvDate);
            }
          });

          const rawSortedDates = Array.from(datesSet).sort();

          // Rellenamos todos los días calendario continuos para que nunca falte un lunes bancario ni feriado
          const sortedDates = rawSortedDates.length > 0
            ? generateContinuousDates(rawSortedDates[0], rawSortedDates[rawSortedDates.length - 1])
            : [];

          availableDates.value = sortedDates.map(dateStr => {
            const [year, month, day] = dateStr.split('-');
            const shortYear = year.slice(-2);

            return {
              label: `${day}/${month}/${shortYear}`,
              value: dateStr
            };
          });

          if (availableDates.value.length > 0) {
            const todayVenezuela = getVenezuelaDateStr(new Date().toISOString());
            const sortedBinanceDates = [...binanceDates].sort().reverse();
            const currentDayBinance = sortedBinanceDates.length > 0 ? sortedBinanceDates[0] : null;

            if (sortedDates.includes(todayVenezuela)) {
              selectedDate.value = todayVenezuela;
            } else if (currentDayBinance && sortedDates.includes(currentDayBinance)) {
              selectedDate.value = currentDayBinance;
            } else {
              selectedDate.value = availableDates.value[0].value;
            }

            updateValuesForDate(selectedDate.value);
          }
        }
      } catch (error) {
        console.error('Error al cargar historial:', error);
        $q.notify({
          message: 'No se pudo conectar con el servidor para cargar el historial',
          color: 'negative',
          position: 'center',
        });
      } finally {
        $q.loading.hide();
      }
    }

    onMounted(() => {
      loadHistory();
    });

    return {
      tab: ref('$ a Bs.'),
      USDamountPromedio,
      USDamountBCV,
      USDamountParallel,
      PromedioamountUSD,
      BCVamountUSD,
      ParallelamountUSD,
      promedioValue,
      OfficialValue,
      ParallelValue,
      colorBcv,
      symbolBcv,
      percentBcv,
      colorParallel,
      symbolParallel,
      percentParallel,
      colorPromedio,
      symbolPromedio,
      percentPromedio,
      computedBCVtoUSD,
      computedUSDtoBCV,
      computedUSDtoParallel,
      computedParalleltoUSD,
      computedPromediotoUSD,
      computedUSDtoPromedio,
      BcvFormatDate,
      ParallelFormatDate,
      consultHourParallel,
      consultHourBcv,
      availableDates,
      selectedDate,
      copyValue,
      onDateChange(val) {
        returnToZeroBcv();
        returnToZeroParallel();
        returnToZeroPromedio();
        updateValuesForDate(val);
      }
    };
  }
});
</script>
